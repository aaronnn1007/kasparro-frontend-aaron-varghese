"use client";

import { useAuditStore } from "@/stores/auditStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AuditPage = () => {
  const { modules, selectedModule, selectModule } = useAuditStore();

  if (!selectedModule) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex">
      <aside className="w-1/4 pr-8">
        <h2 className="text-2xl font-bold mb-4">Audit Modules</h2>
        <nav className="flex flex-col space-y-2">
          {modules.map((module) => (
            <button
              key={module.id}
              onClick={() => selectModule(module.id)}
              className={`p-2 rounded text-left ${
                selectedModule.id === module.id ? "bg-muted font-bold" : ""
              }`}
            >
              {module.name}
            </button>
          ))}
        </nav>
      </aside>
      <main className="w-3/4">
        <Card>
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <span>{selectedModule.name}</span>
              <span className="text-2xl font-bold">{selectedModule.score}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-2">Key Insights</h3>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {selectedModule.insights.map((insight, i) => (
                  <li key={i}>{insight}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">Issues / Flags</h3>
              {selectedModule.issues.length > 0 ? (
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  {selectedModule.issues.map((issue, i) => (
                    <li key={i}>{issue}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">No issues found.</p>
              )}
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">Recommendations</h3>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {selectedModule.recommendations.map((rec, i) => (
                  <li key={i}>{rec}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AuditPage;
