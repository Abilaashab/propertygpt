import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend, Tooltip } from 'recharts';
import { ArrowLeft } from 'lucide-react';

const neighborhoodData = {
  Koramangala: {
    Schools: 7,
    Connectivity: 9,
    Lifestyle: 9,
    Safety: 7,
    'Price Growth': 8,
    'Water stability': 9,
    overall: 7.9,
    highlight: 'Best for Lifestyle & Startups',
  },
  Whitefield: {
    Schools: 9,
    Connectivity: 7,
    Lifestyle: 6,
    Safety: 8,
    'Price Growth': 9,
    'Water stability': 6,
    overall: 6.9,
    highlight: 'Best for Families & Long-Term Growth',
  },
  Indiranagar: {
    Schools: 8,
    Connectivity: 8,
    Lifestyle: 8,
    Safety: 8,
    'Price Growth': 7,
    'Water stability': 7,
    overall: 7.7,
    highlight: 'Best for Balanced Living',
  },
  'HSR Layout': {
    Schools: 8,
    Connectivity: 8,
    Lifestyle: 7,
    Safety: 8,
    'Price Growth': 8,
    'Water stability': 9,
    overall: 7.8,
    highlight: 'Best for Young Professionals',
  },
  Jayanagar: {
    Schools: 9,
    Connectivity: 7,
    Lifestyle: 6,
    Safety: 9,
    'Price Growth': 7,
    'Water stability': 9,
    overall: 8.9,
    highlight: 'Best for Community & Safety',
  },
  'Electronic City': {
    Schools: 6,
    Connectivity: 7,
    Lifestyle: 5,
    Safety: 7,
    'Price Growth': 9,
    'Water stability': 7,
    overall: 6.7,
    highlight: 'Best for Affordable Investment',
  },
};

const popularNeighborhoods = [
  'Koramangala',
  'Whitefield',
  'Indiranagar',
  'HSR Layout',
  'Jayanagar',
  'Electronic City',
];

const NeighborhoodComparison = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (neighborhood: string) => {
    setSelected((prev) => {
      if (prev.includes(neighborhood)) {
        return prev.filter((n) => n !== neighborhood);
      } else if (prev.length < 3) {
        return [...prev, neighborhood];
      }
      return prev;
    });
  };

  const canCompare = selected.length > 1;

  const colors = ['#8884d8', '#82ca9d', '#ffc658'];

  const chartData = [
    'Schools',
    'Connectivity',
    'Lifestyle',
    'Safety',
    'Price Growth',
    'Water stability',
  ].map((factor) => ({
    factor,
    ...selected.reduce((acc, n) => {
      acc[n] = neighborhoodData[n][factor];
      return acc;
    }, {}),
  }));

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-header py-8">
        <div className="max-w-7xl mx-auto px-8">
          <Link to="/" className="inline-block mb-4">
            <Button variant="ghost" className="text-header-foreground hover:bg-header-foreground/10">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-header-foreground mb-4">Compare Neighborhoods</h1>
          <p className="text-lg text-header-foreground/80">Select up to 3 neighborhoods in Bengaluru to compare.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto p-8">

        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Select onValueChange={handleSelect} value={''}>
                <SelectTrigger className="w-[250px]">
                  <SelectValue placeholder="Select a neighborhood" />
                </SelectTrigger>
                <SelectContent>
                  {popularNeighborhoods.map((n) => (
                    <SelectItem key={n} value={n} disabled={selected.length >= 3 && !selected.includes(n)}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={() => setShowResults(true)} disabled={!canCompare}>
                Compare
              </Button>
            </div>
            <div className="mt-4 flex gap-2">
              {selected.map((n) => (
                <div key={n} className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded-full">
                  {n}
                  <button onClick={() => handleSelect(n)} className="ml-2 text-blue-500 hover:text-blue-700">
                    &times;
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {showResults && canCompare && (
          <div>
            {/* AI Summary */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">AI Summary</h2>
              <p className="text-gray-600">Koramangala offers the best lifestyle and nightlife, while Whitefield scores higher for schools and long-term investment. Indiranagar strikes a balance with connectivity and community vibe.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Radar Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Factor Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadarChart cx={300} cy={250} outerRadius={150} width={600} height={500} data={chartData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="factor" />
                    <PolarRadiusAxis angle={30} domain={[0, 10]} />
                    {selected.map((n, i) => (
                      <Radar key={n} name={n} dataKey={n} stroke={colors[i]} fill={colors[i]} fillOpacity={0.6} />
                    ))}
                    <Legend />
                    <Tooltip />
                  </RadarChart>
                </CardContent>
              </Card>

              {/* Scorecards */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Neighborhood Scorecards</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  {selected.map(n => (
                    <Card key={n}>
                      <CardHeader>
                        <CardTitle>{n}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-3xl font-bold">{neighborhoodData[n].overall}</p>
                        <p className="text-sm text-gray-500">Overall Score</p>
                        <p className="mt-4 font-semibold">{neighborhoodData[n].highlight}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NeighborhoodComparison;
