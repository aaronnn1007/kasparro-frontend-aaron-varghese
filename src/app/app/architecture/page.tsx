const ArchitecturePage = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-center">System Architecture</h1>
      <div className="flex flex-col items-center space-y-8">
        
        {/* InputAssembler */}
        <div className="p-6 border rounded-lg w-full max-w-md text-center">
          <h2 className="text-2xl font-bold">InputAssembler</h2>
          <p className="text-muted-foreground">Gathers data from various sources</p>
        </div>

        <div className="text-2xl">↓</div>

        {/* ContextPack */}
        <div className="p-6 border rounded-lg w-full max-w-md text-center">
          <h2 className="text-2xl font-bold">ContextPack</h2>
          <p className="text-muted-foreground">Structures and enriches the data</p>
        </div>

        <div className="text-2xl">↓</div>

        {/* Audit Modules */}
        <div className="p-6 border rounded-lg w-full max-w-md text-center">
          <h2 className="text-2xl font-bold">Audit Modules</h2>
          <p className="text-muted-foreground">Analyzes the data through 7 different lenses</p>
        </div>

        <div className="text-2xl">↓</div>

        {/* Output Surfaces */}
        <div className="p-6 border rounded-lg w-full max-w-md text-center">
          <h2 className="text-2xl font-bold">Output Surfaces</h2>
          <p className="text-muted-foreground">Presents the findings in the dashboard and reports</p>
        </div>

      </div>
    </div>
  );
};

export default ArchitecturePage;
