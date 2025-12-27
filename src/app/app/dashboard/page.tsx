"use client";

import { useBrandStore } from "@/stores/brandStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const DashboardPage = () => {
  const { brands, selectedBrand, selectBrand } = useBrandStore();

  if (!selectedBrand) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <Select onValueChange={(value) => selectBrand(value)} defaultValue={selectedBrand.id}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select a brand" />
          </SelectTrigger>
          <SelectContent>
            {brands.map((brand) => (
              <SelectItem key={brand.id} value={brand.id}>
                {brand.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>AI Visibility Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{selectedBrand.aiVisibilityScore}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Trust / EEAT Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{selectedBrand.trustEEATScore}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Non-Branded Keyword Coverage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{selectedBrand.nonBrandedKeywordCoverage}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Last Audit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{new Date(selectedBrand.lastAudit).toLocaleDateString()}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
