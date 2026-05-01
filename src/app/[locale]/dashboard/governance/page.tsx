import React from 'react';
import { Globe, FileText, Vote, Users, MessageSquare, Clock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function GovernancePage() {
  const proposals = [
    { 
      id: 'PROP-204', 
      title: 'Industrial RIP Standard v3.0 Implementation', 
      status: 'Voting', 
      category: 'Technical',
      votesFor: '84.2%',
      votesAgainst: '15.8%',
      expiresIn: '2 days'
    },
    { 
      id: 'PROP-203', 
      title: 'New Validation Nodes in Asia-Pacific Region', 
      status: 'Passed', 
      category: 'Infrastructure',
      votesFor: '98.1%',
      votesAgainst: '1.9%',
      expiresIn: 'Expired'
    },
    { 
      id: 'PROP-202', 
      title: 'Update Global SLA for Industrial Clients', 
      status: 'Passed', 
      category: 'Legal',
      votesFor: '92.5%',
      votesAgainst: '7.5%',
      expiresIn: 'Expired'
    },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black font-space tracking-tighter uppercase">
            METRIX CHAIN™ <span className="text-primary">Governance</span>
          </h1>
          <p className="text-muted-foreground mt-1 font-medium">Decentralized decision making for the global pharmaceutical ecosystem.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all">
          <FileText className="w-4 h-4" />
          Submit Proposal
        </button>
      </header>

      {/* Governance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-primary/10 border-primary/20 backdrop-blur-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-primary/20 text-primary">
              <Vote className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-primary uppercase tracking-widest">Your Voting Power</p>
              <p className="text-2xl font-black font-space">125,480 VP</p>
            </div>
          </div>
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-primary w-3/4" />
          </div>
        </Card>

        <Card className="p-6 bg-white/[0.02] border-white/5 backdrop-blur-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-white/5 text-blue-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Active Voters</p>
              <p className="text-2xl font-black font-space">12,842</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-black text-emerald-400 uppercase">+12% from last epoch</span>
          </div>
        </Card>

        <Card className="p-6 bg-white/[0.02] border-white/5 backdrop-blur-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-white/5 text-amber-400">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Discussions</p>
              <p className="text-2xl font-black font-space">348</p>
            </div>
          </div>
          <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">24 active threads</span>
        </Card>
      </div>

      {/* Active Proposals */}
      <div className="space-y-4">
        <h2 className="text-sm font-black uppercase tracking-widest px-1">Active Proposals</h2>
        {proposals.map((prop) => (
          <Card key={prop.id} className="p-6 bg-white/[0.02] border-white/5 hover:bg-white/[0.04] transition-all group cursor-pointer">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black text-primary px-2 py-0.5 rounded bg-primary/10 border border-primary/20">
                    {prop.id}
                  </span>
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                    {prop.category}
                  </span>
                </div>
                <h3 className="text-lg font-black font-space group-hover:text-primary transition-colors">{prop.title}</h3>
                <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Expires in: {prop.expiresIn}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <Vote className="w-3.5 h-3.5" />
                    <span>Quorum Reached</span>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-64 space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-black uppercase">
                    <span>For: {prop.votesFor}</span>
                    <span>Against: {prop.votesAgainst}</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden flex">
                    <div className="h-full bg-primary" style={{ width: prop.votesFor }} />
                    <div className="h-full bg-red-400/50" style={{ width: prop.votesAgainst }} />
                  </div>
                </div>
                <button className="w-full py-2 rounded-lg bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                  Cast Vote
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

