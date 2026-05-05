const express=require('express')
const nodemailer = require("nodemailer");
const mongoose = require("mongoose");
const College = require("./models/College");
const Blog = require("./models/Blog");
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

// Verify transporter connection
transporter.verify((error, success) => {
  if (error) {
    console.log("Email transporter error:", error);
  } else {
    console.log("Email transporter ready");
  }
});

const app=express();
const cors=require('cors')

// CORS configuration
app.use(
  cors({
    origin: function (origin, callback) {
      const allowedOrigins = [
        "http://localhost:5173",
        "http://localhost:3000",
        "https://internship-web-app-mu.vercel.app",
      ];
      
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected "))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.post("/api/contact", async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      course,
      city,
      message,
    } = req.body;
     console.log("EMAIL_USER:", process.env.EMAIL_USER);
    console.log("CONTACT_RECEIVER:", process.env.CONTACT_RECEIVER);
    console.log("Student email:", email);
    console.log("Request body:", req.body);
    const fullName = `${firstName} ${lastName}`.trim();

    const adminMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_RECEIVER,
      subject: `New Contact Form Submission from ${fullName}`,
      html: `
        <h2>New Student Enquiry</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Course Interested In:</strong> ${course}</p>
        <p><strong>Preferred City:</strong> ${city}</p>
        <p><strong>Message:</strong> ${message || "No message provided"}</p>
      `,
    };

    const userMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "We received your enquiry - Scholarly",
      html: `
        <h2>Thank you for contacting Scholarly</h2>
        <p>Hi ${fullName},</p>
        <p>We have received your enquiry. Our team will contact you within 24 hours.</p>
        <h3>Your submitted details:</h3>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Course Interested In:</strong> ${course}</p>
        <p><strong>Preferred City:</strong> ${city}</p>
        <p><strong>Message:</strong> ${message || "No message provided"}</p>
        <br />
        <p>Regards,</p>
        <p>Scholarly Team</p>
      `,
    };

    // Send emails asynchronously without waiting
    transporter.sendMail(adminMailOptions, (err) => {
      if (err) {
        console.error("❌ Failed to send admin email:", err.message);
      } else {
        console.log("✅ Admin email sent successfully");
      }
    });

    transporter.sendMail(userMailOptions, (err) => {
      if (err) {
        console.error("❌ Failed to send user email:", err.message);
      } else {
        console.log("✅ User email sent successfully");
      }
    });

    // Return success immediately without waiting for email
    res.status(200).json({ message: "Form submitted successfully" });
  } catch (error) {
    console.error("Contact form error:", error.message);
    res.status(500).json({ message: "Failed to process form", error: error.message });
  }
});


app.get("/api/colleges", async (req, res) => {
  try {
    const colleges = await College.find();
    res.json(colleges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/colleges", async (req, res) => {
  try {
    const newCollege = new College(req.body);
    await newCollege.save();
    res.json(newCollege);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//delete
app.delete("/api/colleges/:id", async (req, res) => {
  try {
    await College.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
app.put("/api/colleges/:id", async (req, res) => {
  try {
    const updated = await College.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


//fetching the college
app.get("/api/colleges/:id", async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    res.json(college);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


//blog routes 

app.get("/api/blogs", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blogs", error });
  }
});

app.get("/api/blogs/:slug", async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blog", error });
  }
});

app.post("/api/blogs", async (req, res) => {
  try {
    const blog = await Blog.create(req.body);
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: "Failed to create blog", error });
  }
});

app.delete("/api/blogs/:id", async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete blog", error });
  }
});

app.get("/api/blogs/id/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blog", error });
  }
});

app.put("/api/blogs/:id", async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: "Failed to update blog", error });
  }
});
//signup route
app.post("/api/auth/signup", async (req, res) => {
  try {
    console.log("Signup body:", req.body);

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists. Please login.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { id: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Signup successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);

    res.status(500).json({
      message: error.message || "Signup failed",
    });
  }
});


//Login system
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error });
  }
});

//admin
app.post("/api/admin/login", (req, res) => {
  const { email, password } = req.body;

  const adminEmail = process.env.ADMIN_EMAIL ;
  const adminPassword = process.env.ADMIN_PASSWORD ;

  if (email === adminEmail && password === adminPassword) {
    return res.json({
      message: "Admin login successful",
      adminToken: "admin_logged_in",
    });
  }

  res.status(401).json({ message: "Invalid admin credentials" });
});

app.get("/api/blogs/:slug", async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blog", error });
  }
});


app.listen(5000,()=>{
    console.log("server running")
})

