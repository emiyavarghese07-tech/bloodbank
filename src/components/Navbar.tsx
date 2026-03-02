import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Droplet, Users, PlusCircle } from 'lucide-react';

interface NavbarProps {
  onRegisterClick: () => void;
  availableCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ onRegisterClick, availableCount }) => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg">
            <Droplet className="w-6 h-6 text-white fill-current" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-secondary leading-none">BloodLink</h1>
            <p className="text-[10px] text-primary font-bold uppercase tracking-wider">Kerala</p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-6">
          <Badge variant="outline" className="hidden md:flex items-center gap-2 py-1.5 px-3 border-green-200 bg-green-50 text-green-700">
            <Users className="w-4 h-4" />
            <span className="font-semibold">Available Donors: {availableCount}</span>
          </Badge>
          
          <div className="md:hidden flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold border border-green-100">
             <Users className="w-3 h-3" />
             {availableCount}
          </div>

          <Button 
            onClick={onRegisterClick}
            className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Register as Donor</span>
            <span className="sm:hidden">Join</span>
          </Button>
        </div>
      </div>
    </nav>
  );
};
