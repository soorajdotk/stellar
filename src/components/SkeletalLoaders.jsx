import React from 'react';

export function BalanceSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="flex justify-between items-start">
        <div className="space-y-2 w-1/2">
          <div className="h-4 bg-slate-800/60 rounded-md w-24"></div>
          <div className="h-10 bg-slate-800/60 rounded-lg w-48"></div>
        </div>
        <div className="h-8 bg-slate-800/60 rounded-full w-20"></div>
      </div>
      <div className="h-3 bg-slate-800/60 rounded-md w-full"></div>
    </div>
  );
}

export function TransactionsSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      {[1, 2, 3].map((n) => (
        <div 
          key={n} 
          className="flex justify-between items-center p-4 border border-slate-900/40 bg-slate-950/20 rounded-xl"
        >
          <div className="flex items-center space-x-3 w-2/3">
            <div className="w-10 h-10 rounded-lg bg-slate-800/60 shrink-0"></div>
            <div className="space-y-2 w-full">
              <div className="h-4 bg-slate-800/60 rounded-md w-1/3"></div>
              <div className="h-3 bg-slate-800/60 rounded-md w-1/2"></div>
            </div>
          </div>
          <div className="space-y-2 w-1/5 items-end flex flex-col">
            <div className="h-4 bg-slate-800/60 rounded-md w-16"></div>
            <div className="h-3 bg-slate-800/60 rounded-md w-10"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
