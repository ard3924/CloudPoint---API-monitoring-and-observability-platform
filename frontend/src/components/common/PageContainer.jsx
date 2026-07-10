const PageContainer = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl px-8 py-8">
        {children}
      </div>
    </div>
  );
};

export default PageContainer;