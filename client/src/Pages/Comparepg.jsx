import React from "react";
import Navbar from "../components/Home/Navbar";
import Divider from "../components/Home/Divider";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BarChart3,
  Building2,
  GraduationCap,
  IndianRupee,
  MapPin,
  Star,
  Trophy,
  Wallet,
} from "lucide-react";

const Comparepg = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedColleges = location.state?.selectedColleges || [];

  const parameters = [
    {
      label: "NIRF Ranking",
      icon: Trophy,
      getValue: (c) => c.ranking?.nirf || "N/A",
    },
    {
      label: "Average Fees",
      icon: IndianRupee,
      getValue: (c) => c.fees?.avg || "N/A",
    },
    {
      label: "Average Package",
      icon: Wallet,
      getValue: (c) => c.placements?.average || "N/A",
    },
    {
      label: "Campus Size",
      icon: Building2,
      getValue: (c) => (c.campusSize ? `${c.campusSize} acres` : "N/A"),
    },
    {
      label: "Student Rating",
      icon: Star,
      getValue: (c) => c.rating || "N/A",
    },
    {
      label: "State",
      icon: MapPin,
      getValue: (c) => c.state || "N/A",
    },
    {
      label: "Type",
      icon: GraduationCap,
      getValue: (c) => c.type || "N/A",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50">
        <section className="px-4 py-8 sm:px-6 md:px-16">
          <button
            onClick={() => navigate(-1)}
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="rounded-lg border border-green-100 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                  <BarChart3 size={16} />
                  College Comparison
                </span>

                <h1 className="text-3xl font-bold text-gray-950 md:text-4xl">
                  Compare Colleges
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 md:text-base">
                  Compare selected colleges across ranking, fees, placements,
                  campus size, rating, state, and institution type.
                </p>
              </div>

              <div className="rounded-lg bg-green-700 px-5 py-4 text-white">
                <p className="text-sm text-green-100">Selected Colleges</p>
                <p className="text-3xl font-bold">{selectedColleges.length}</p>
              </div>
            </div>
          </div>
        </section>

        {selectedColleges.length === 0 ? (
          <section className="px-4 pb-12 sm:px-6 md:px-16">
            <div className="rounded-lg border border-dashed border-green-200 bg-white p-10 text-center shadow-sm">
              <GraduationCap className="mx-auto mb-4 text-green-700" size={42} />

              <h2 className="text-2xl font-bold text-gray-950">
                No colleges selected
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600">
                Select up to 2 colleges from the college listing page to compare
                fees, rankings, placements, reviews, and more.
              </p>

              <button
                onClick={() => navigate("/universities")}
                className="mt-6 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-700"
              >
                Browse Colleges
              </button>
            </div>
          </section>
        ) : (
          <>
            <section className="px-4 pb-6 sm:px-6 md:px-16">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {selectedColleges.map((c, i) => (
                  <div
                    key={c._id || c.short || i}
                    className="rounded-lg border border-green-100 bg-white p-5 shadow-sm transition hover:border-green-200 hover:shadow-md"
                  >
                    <div className="mb-4 flex items-start justify-between gap-4">
                      <div>
                        <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700">
                          {c.short || `College ${i + 1}`}
                        </span>

                        <h3 className="mt-3 line-clamp-2 text-lg font-bold text-gray-950">
                          {c.name || "College name unavailable"}
                        </h3>
                      </div>

                      <Star
                        size={22}
                        className="shrink-0 fill-green-600 text-green-600"
                      />
                    </div>

                    <p className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin size={16} className="text-green-700" />
                      {c.state || "State unavailable"}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="hidden px-4 pb-12 md:block md:px-16">
              <div className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm">
                <div
                  className="grid bg-slate-950 text-white"
                  style={{
                    gridTemplateColumns: `240px repeat(${selectedColleges.length}, minmax(0, 1fr))`,
                  }}
                >
                  <div className="p-4 text-sm font-bold">Parameter</div>

                  {selectedColleges.map((c, i) => (
                    <div
                      key={c._id || c.short || i}
                      className="border-l border-white/10 p-4 text-center"
                    >
                      <p className="text-sm font-bold">{c.short}</p>
                      <p className="mt-1 line-clamp-1 text-xs text-gray-300">
                        {c.name}
                      </p>
                    </div>
                  ))}
                </div>

                {parameters.map((param, i) => {
                  const Icon = param.icon;

                  return (
                    <div
                      key={param.label}
                      className={`grid items-stretch border-t border-gray-100 ${
                        i % 2 === 0 ? "bg-white" : "bg-gray-50/70"
                      }`}
                      style={{
                        gridTemplateColumns: `240px repeat(${selectedColleges.length}, minmax(0, 1fr))`,
                      }}
                    >
                      <div className="flex items-center gap-3 p-4 font-semibold text-gray-900">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-100 text-green-700">
                          <Icon size={18} />
                        </div>
                        {param.label}
                      </div>

                      {selectedColleges.map((c, j) => (
                        <div
                          key={c._id || c.short || j}
                          className="flex items-center justify-center border-l border-gray-100 p-4 text-center font-semibold text-gray-700"
                        >
                          {param.getValue(c)}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="px-4 pb-12 md:hidden">
              <div className="space-y-4">
                {parameters.map((param) => {
                  const Icon = param.icon;

                  return (
                    <div
                      key={param.label}
                      className="rounded-lg border border-gray-100 bg-white p-4 shadow-sm"
                    >
                      <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-100 text-green-700">
                          <Icon size={18} />
                        </div>

                        <h3 className="font-bold text-gray-950">
                          {param.label}
                        </h3>
                      </div>

                      <div className="space-y-3">
                        {selectedColleges.map((c, i) => (
                          <div
                            key={c._id || c.short || i}
                            className="flex items-center justify-between gap-4 rounded-lg bg-gray-50 p-3"
                          >
                            <span className="text-sm font-semibold text-gray-600">
                              {c.short || `College ${i + 1}`}
                            </span>

                            <span className="text-right text-sm font-bold text-gray-950">
                              {param.getValue(c)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </main>

      <Divider />
    </>
  );
};

export default Comparepg;
