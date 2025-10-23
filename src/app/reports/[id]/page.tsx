import React from "react";

const Cite = ({ sources }: { sources: number | number[] }) => {
  const sourceArray = Array.isArray(sources) ? sources : [sources];
  return (
    <sup className="text-orange-600 text-xs mx-0.5">
      {sourceArray.map((num, i) => (
        <span key={i}>
          [{num}]{i < sourceArray.length - 1 ? "," : ""}
        </span>
      ))}
    </sup>
  );
};

const Breadcrumbs = () => (
  <nav aria-label="breadcrumb" className="text-sm text-gray-500 mb-3">
    <span>Home</span> &gt; <span>Industry Reports</span> &gt;{" "}
    <span className="font-semibold text-gray-900">
      Global Voice Biometrics Market
    </span>
  </nav>
);

const MetricCard = ({
  title,
  value,
  sources,
}: {
  title: string;
  value: string;
  sources: number | number[];
}) => (
  <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
    <h3 className="text-sm text-gray-600">{title}</h3>
    <p className="text-xl font-bold text-gray-900">
      {value}
      <Cite sources={sources} />
    </p>
  </div>
);

const HeroMetrics = () => (
  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 my-8">
    <MetricCard
      title="Market Size (2024)"
      value="USD XX billion"
      sources={[25, 27]}
    />
    <MetricCard title="CAGR (2024-2030)" value="16.75%" sources={[25, 27]} />
    <MetricCard title="Forecast Period" value="2024 – 2030" sources={[1]} />
    <MetricCard title="Largest Market" value="North America" sources={[48]} />
    <MetricCard
      title="Fastest Growing Market"
      value="Asia-Pacific"
      sources={[52]}
    />
  </div>
);

const ReportDescription = () => (
  <section id="description" className="my-10">
    <h2 className="text-2xl font-bold text-gray-900 mb-4">
      Report <span className="text-orange-600">Description</span>
    </h2>
    <p className="text-gray-700 mb-4 leading-relaxed">
      The Global Voice Biometrics Market refers to the industry that deals with
      the use of voice recognition technology for identification and
      authentication purposes.
      <Cite sources={[28]} /> This market includes various companies that
      develop, manufacture, and sell voice biometric systems or services.
      <Cite sources={[29]} /> These systems analyze a person's unique vocal
      characteristics such as pitch, tone, cadence, and speech patterns to
      verify their identity.
      <Cite sources={[30]} />
    </p>
    <p className="text-gray-700 leading-relaxed">
      The global voice biometrics market has been growing due to several
      factors, including increased demand for secure and convenient
      authentication methods, advancements in artificial intelligence (AI) and
      machine learning technologies, and the need to prevent fraudulent
      activities.
      <Cite sources={[31]} /> Moreover, the adoption of remote working and
      digitalization trends have also contributed to the growth of this market.
      <Cite sources={[32]} />
    </p>
  </section>
);

const MarketDynamics = () => (
  <section id="dynamics" className="my-10">
    <h2 className="text-2xl font-bold text-gray-900 mb-4">
      Market <span className="text-orange-600">Dynamics</span>
    </h2>

    <h3 className="text-xl font-semibold mt-6 mb-3 text-gray-900">
      Key Drivers
    </h3>
    <ul className="list-disc pl-6 text-gray-700 space-y-2">
      <li>
        <strong className="text-orange-600">
          Increasing demand for enhanced security and fraud prevention:
        </strong>
        <Cite sources={[35]} /> The market is significantly driven by growing
        security needs.
      </li>
      <li>
        <strong className="text-orange-600">
          Growing adoption of voice-activated smart devices
        </strong>
        <Cite sources={[43]} />
      </li>
    </ul>

    <h3 className="text-xl font-semibold mt-6 mb-3 text-gray-900">
      Key Restraints
    </h3>
    <ul className="list-disc pl-6 text-gray-700 space-y-2">
      <li>
        High implementation costs and technological complexity.
        <Cite sources={[45]} />
      </li>
      <li>
        Privacy concerns and regulatory challenges.
        <Cite sources={[46]} />
      </li>
    </ul>
  </section>
);

const Segmentation = () => (
  <section id="segmentation" className="my-10">
    <h2 className="text-2xl font-bold text-gray-900 mb-4">
      Market <span className="text-orange-600">Segmentation</span>
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        {
          title: "By Type",
          data: ["Active Biometrics", "Passive Biometrics"],
          source: [4],
        },
        {
          title: "By Deployment Model",
          data: ["On-premises", "Cloud"],
          source: [7],
        },
        {
          title: "By Enterprise Size",
          data: ["SMEs", "Large Enterprises"],
          source: [11],
        },
        {
          title: "By Vertical",
          data: [
            "Banking, Financial Services, and Insurance",
            "Retail and E-commerce",
            "Government and Defense",
            "Other Verticals",
          ],
          source: [14],
        },
      ].map((seg) => (
        <div
          key={seg.title}
          className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm hover:shadow-md transition"
        >
          <h4 className="font-semibold text-gray-900 mb-2">
            {seg.title}
            <Cite sources={seg.source} />
          </h4>
          <ul className="list-disc pl-5 text-gray-700 text-sm space-y-1">
            {seg.data.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

const RegionalAnalysis = () => (
  <section id="regional" className="my-10">
    <h2 className="text-2xl font-bold text-gray-900 mb-4">
      Regional <span className="text-orange-600">Analysis</span>
    </h2>
    <p className="text-gray-700 mb-3">
      <strong className="text-orange-600">North America</strong> dominated the
      market in 2024. <Cite sources={[48]} />
    </p>
    <p className="text-gray-700">
      <strong className="text-orange-600">Asia-Pacific</strong> is expected to
      grow at the fastest CAGR. <Cite sources={[52]} />
    </p>
  </section>
);

const CompetitiveLandscape = () => (
  <section id="competitive" className="my-10">
    <h2 className="text-2xl font-bold text-gray-900 mb-4">
      Competitive <span className="text-orange-600">Landscape</span>
    </h2>
    <ul className="list-disc pl-6 text-gray-700 space-y-2">
      <li>
        Nuance Communications Inc.
        <Cite sources={[60]} />
      </li>
      <li>
        Verint Systems Inc.
        <Cite sources={[61]} />
      </li>
      <li>
        NICE Ltd.
        <Cite sources={[62]} />
      </li>
      <li>
        Pindrop Security Inc.
        <Cite sources={[65]} />
      </li>
    </ul>
  </section>
);

const MarketReportPage = () => (
  <div className="bg-slate-50 font-sans max-w-7xl mx-auto px-6 py-16">
    <div className="flex flex-col lg:flex-row gap-10">
      <main className="flex-grow w-full lg:w-2/3 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <Breadcrumbs />
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 my-6">
          Global Voice Biometrics Market Report
        </h1>
        <HeroMetrics />
        <ReportDescription />
        <MarketDynamics />
        <Segmentation />
        <RegionalAnalysis />
        <CompetitiveLandscape />
      </main>

      <aside className="w-full lg:w-1/3 lg:sticky top-28 h-fit">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4 text-gray-900">
            Report Options
          </h3>
          <button className="w-full bg-orange-600 text-white py-3 rounded-lg font-medium mb-3 hover:bg-orange-700 transition">
            Download Free Sample
          </button>
          <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition">
            Buy Now
          </button>

          <h3 className="text-lg font-semibold mt-8 mb-4 text-gray-900">
            Table of Contents
          </h3>
          <ul className="space-y-2 text-orange-600 text-sm">
            <li>
              <a href="#description" className="hover:underline">
                1. Report Description
              </a>
            </li>
            <li>
              <a href="#dynamics" className="hover:underline">
                2. Market Dynamics
              </a>
            </li>
            <li>
              <a href="#segmentation" className="hover:underline">
                3. Market Segmentation
              </a>
            </li>
            <li>
              <a href="#regional" className="hover:underline">
                4. Regional Analysis
              </a>
            </li>
            <li>
              <a href="#competitive" className="hover:underline">
                5. Competitive Landscape
              </a>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
);

export default MarketReportPage;
