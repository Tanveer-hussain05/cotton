export default function OrdersTabs({ filterTabs, activeTab, setActiveTab }) {
  return (
    <div className="flex gap-4 border-b border-gray-200 mb-6 overflow-x-auto scrollbar-none">
      {filterTabs.map((tab, i) => (
        <button
          key={tab}
          onClick={() => setActiveTab(i)}
          className={`pb-2 text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors ${
            activeTab === i
              ? "border-primary-400 text-primary-500 font-semibold"
              : "border-transparent text-gray-600 hover:text-gray-900"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}