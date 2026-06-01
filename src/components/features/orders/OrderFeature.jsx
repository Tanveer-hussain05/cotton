"use client";

import { useState } from "react";
import { mockOrder } from "@/lib/data";
import OrdersBreadcrumb from "./components/OrdersBreadcrumb";
import OrdersTabs from "./components/OrdersTabs";
import OrderCard from "./components/OrderCard";

const FILTER_TABS = ["Orders", "Buy Again", "Not Yet Shipped", "Cancelled Orders"];

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      {/* 1. Breadcrumb Component */}
      <OrdersBreadcrumb />

      <h1 className="text-2xl font-bold mb-4 text-gray-900 tracking-tight">Your Orders</h1>

      {/* 2. Swappable Header Status Tabs */}
      <OrdersTabs 
        filterTabs={FILTER_TABS} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      {/* Date Select Timeline Filter */}
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-gray-600">
          1 order placed in{" "}
          <select className="border border-gray-300 bg-white rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400">
            <option>Past 3 days</option>
            <option>Past month</option>
            <option>Past 3 months</option>
            <option>2024</option>
          </select>
        </p>
      </div>

    
      <OrderCard order={mockOrder} />
    </div>
  );
}