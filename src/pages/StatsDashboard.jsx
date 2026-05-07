import { useState } from 'react';
import { Download } from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import PageTransition from '../components/PageTransition';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import { dashboardStats, recyclingRates } from '../data/stats';
import { plasticProduction, oceanAccumulation } from '../data/plasticData';
import { foodWasteVsHunger, foodWasteByStage } from '../data/foodData';
import { ewasteGeneration, ewasteByRegion } from '../data/ewasteData';
import { fashionProduction } from '../data/fashionData';
import { co2Concentration, perCapitaEmissions, emissionsBySector } from '../data/carbonData';

const COLORS = ['#2D5016', '#4A7C2F', '#6B8C3E', '#8B6914', '#9CAF88', '#8B7355'];
const tabs = ['All', 'Plastic', 'Food', 'E-Waste', 'Fashion', 'Carbon'];

function DownloadCSV({ data, filename }) {
  const handleDownload = () => {
    const keys = Object.keys(data[0]);
    const csv = [keys.join(','), ...data.map(row => keys.map(k => row[k]).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <button onClick={handleDownload} className="flex items-center gap-2 text-xs text-forest border border-forest/20 hover:bg-forest/5 px-3 py-1.5 rounded-lg transition-colors">
      <Download size={12} /> Download CSV
    </button>
  );
}

export default function StatsDashboard() {
  const [activeTab, setActiveTab] = useState('All');

  const show = (t) => activeTab === 'All' || activeTab === t;

  return (
    <PageTransition>
      {/* Hero */}
      <section className="py-20 px-4 bg-gradient-to-br from-forest to-green text-cream text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block text-sage text-xs font-semibold tracking-widest uppercase mb-4 bg-cream/10 px-4 py-1.5 rounded-full">Interactive Data</span>
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl mb-4">By the Numbers</h1>
          <p className="text-cream/70 text-lg">A Planet Under Pressure — research-backed data on plastic, food, e-waste, fashion, and carbon.</p>
        </div>
      </section>

      {/* Hero stats */}
      <section className="py-14 px-4 bg-cream">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {dashboardStats.map((s, i) => (
              <StatCard key={s.label} {...s} color={['forest','amber','green','earth','forest','amber'][i]} />
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow="Charts" title="Global Waste & Consumption Data" center />

          <div className="flex flex-wrap justify-center gap-2 mt-8 mb-12">
            {tabs.map(t => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all
                  ${activeTab === t ? 'bg-forest text-cream shadow-card' : 'bg-cream text-bark/65 hover:text-forest hover:bg-forest/5'}`}>
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Plastic production */}
            {show('Plastic') && (
              <ChartCard
                title="Global Plastic Production 1950–2050"
                description="Actual production (solid) and projected trajectory (dashed) in million tonnes."
                source="OECD Global Plastics Outlook 2022"
              >
                <div className="flex justify-end mb-2"><DownloadCSV data={plasticProduction} filename="plastic_production.csv" /></div>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={plasticProduction}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <YAxis tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} />
                    <Line type="monotone" dataKey="tonnes" stroke="#2D5016" strokeWidth={2.5} dot={false} name="Million tonnes" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {/* E-waste by region */}
            {show('E-Waste') && (
              <ChartCard
                title="E-Waste Generation by Region (2023)"
                description="Million tonnes of electronic waste generated across world regions."
                source="Global E-Waste Monitor 2024"
              >
                <div className="flex justify-end mb-2"><DownloadCSV data={ewasteByRegion} filename="ewaste_region.csv" /></div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={ewasteByRegion} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                    <XAxis type="number" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <YAxis type="category" dataKey="region" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} width={70} />
                    <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} />
                    <Bar dataKey="million_tonnes" name="Million tonnes" radius={[0, 6, 6, 0]}>
                      {ewasteByRegion.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {/* Recycling rates */}
            {show('Plastic') && (
              <ChartCard
                title="Recycling Rates by Material"
                description="Percentage of material actually recycled globally. Plastic's 9% stands in stark contrast to metals."
                source="Ellen MacArthur Foundation; Global E-Waste Monitor"
              >
                <div className="flex justify-end mb-2"><DownloadCSV data={recyclingRates} filename="recycling_rates.csv" /></div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={recyclingRates}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                    <XAxis dataKey="material" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <YAxis tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} unit="%" />
                    <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}%`, 'Recycled']} />
                    <Bar dataKey="rate" name="Recycling rate %" radius={[6, 6, 0, 0]}>
                      {recyclingRates.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {/* Food waste vs hunger */}
            {show('Food') && (
              <ChartCard
                title="Food Waste vs. Hungry Population (2000–2023)"
                description="Annual food waste in billion tonnes (left axis) alongside number of hungry people in millions (right axis)."
                source="FAO; UNEP Food Waste Index 2024"
              >
                <div className="flex justify-end mb-2"><DownloadCSV data={foodWasteVsHunger} filename="food_waste_hunger.csv" /></div>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={foodWasteVsHunger}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} />
                    <Legend />
                    <Area yAxisId="left" type="monotone" dataKey="wastedBillion" stroke="#8B6914" fill="#8B6914" fillOpacity={0.2} name="Food wasted (B tonnes)" />
                    <Area yAxisId="right" type="monotone" dataKey="hungryMillion" stroke="#2D5016" fill="#2D5016" fillOpacity={0.15} name="Hungry people (M)" />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {/* CO2 concentration */}
            {show('Carbon') && (
              <ChartCard
                title="Atmospheric CO₂ Concentration 1960–2023"
                description="Parts per million (ppm) measured at Mauna Loa Observatory. The steady upward trend reflects fossil fuel use and deforestation."
                source="NOAA Mauna Loa Observatory; Keeling Curve"
              >
                <div className="flex justify-end mb-2"><DownloadCSV data={co2Concentration} filename="co2_ppm.csv" /></div>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={co2Concentration}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <YAxis domain={[310, 430]} tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v} ppm`, 'CO₂']} />
                    <Line type="monotone" dataKey="ppm" stroke="#2D5016" strokeWidth={2.5} dot={false} name="CO₂ (ppm)" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {/* Per capita emissions */}
            {show('Carbon') && (
              <ChartCard
                title="Per-Capita CO₂ Emissions by Country"
                description="Tonnes of CO₂ equivalent per person per year. The global fair share needed to meet Paris targets is ~2 tonnes."
                source="Our World in Data; Global Carbon Project 2023"
              >
                <div className="flex justify-end mb-2"><DownloadCSV data={perCapitaEmissions} filename="per_capita_co2.csv" /></div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={perCapitaEmissions} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                    <XAxis type="number" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <YAxis type="category" dataKey="country" tick={{ fontSize: 10, fill: '#1C1C1C', opacity: 0.6 }} width={65} />
                    <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}t CO₂`, 'Per capita']} />
                    <Bar dataKey="tonnes" name="Tonnes CO₂/capita" radius={[0, 6, 6, 0]}>
                      {perCapitaEmissions.map((d, i) => (
                        <Cell key={i} fill={d.tonnes > 10 ? '#C0392B' : d.tonnes > 5 ? '#8B6914' : '#2D5016'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {/* Fast fashion production */}
            {show('Fashion') && (
              <ChartCard
                title="Fast Fashion Production Volume 2000–2023"
                description="Billions of garment units produced globally per year. Production roughly doubled between 2000 and 2015 before COVID disruption."
                source="McKinsey Fashion on Climate; Ellen MacArthur Foundation"
              >
                <div className="flex justify-end mb-2"><DownloadCSV data={fashionProduction} filename="fashion_production.csv" /></div>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={fashionProduction}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <YAxis tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}B units`, 'Produced']} />
                    <Area type="monotone" dataKey="billion_units" stroke="#4A7C2F" fill="#4A7C2F" fillOpacity={0.2} name="Billion garments" />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {/* Global emissions sector */}
            {show('Carbon') && (
              <ChartCard
                title="Global GHG Emissions by Sector"
                description="Percentage of total greenhouse gas emissions attributable to each sector. Energy production dominates, with agriculture and industry close behind."
                source="IPCC AR6; Our World in Data 2023"
              >
                <div className="flex justify-end mb-2"><DownloadCSV data={emissionsBySector} filename="emissions_sector.csv" /></div>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={emissionsBySector} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name, value }) => `${name} ${value}%`} labelLine={false}>
                      {emissionsBySector.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}%`, 'Share']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {/* E-waste generation trend */}
            {show('E-Waste') && (
              <ChartCard
                title="E-Waste Generation 2010–2030 (with projection)"
                description="Million tonnes of e-waste generated annually. Projected to reach 82M tonnes by 2030 at current trajectory."
                source="Global E-Waste Monitor 2024"
              >
                <div className="flex justify-end mb-2"><DownloadCSV data={ewasteGeneration} filename="ewaste_trend.csv" /></div>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={ewasteGeneration}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <YAxis tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                    <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} />
                    <Line type="monotone" dataKey="million_tonnes" stroke="#8B6914" strokeWidth={2.5} dot={false} name="Million tonnes" strokeDasharray="0" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

            {/* Food waste by supply stage */}
            {show('Food') && (
              <ChartCard
                title="Where Food Waste Occurs — Developed vs. Developing World"
                description="Percentage of total food waste occurring at each stage of the supply chain. Developed countries waste most at retail and consumer stage; developing countries lose more at production."
                source="FAO SAVE FOOD Initiative; UNEP 2024"
              >
                <div className="flex justify-end mb-2"><DownloadCSV data={foodWasteByStage} filename="food_waste_stage.csv" /></div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={foodWasteByStage}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                    <XAxis dataKey="stage" tick={{ fontSize: 10, fill: '#1C1C1C', opacity: 0.6 }} />
                    <YAxis tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} unit="%" />
                    <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} />
                    <Legend />
                    <Bar dataKey="developed" fill="#2D5016" name="Developed world %" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="developing" fill="#8B6914" name="Developing world %" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            )}

          </div>
        </div>
      </section>
    </PageTransition>
  );
}
