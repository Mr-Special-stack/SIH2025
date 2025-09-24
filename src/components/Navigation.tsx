import { useState } from 'react';
import { Menu, X, Map, FileText, BarChart3, Settings, Home, Plus, Camera, User } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { CameraCapture } from './CameraCapture';

interface NavigationProps {
  activeView: string;
  onViewChange: (view: string) => void;
  isAdmin?: boolean;
  onQuickCapture?: (imageData: string, location?: { lat: number; lng: number }) => void;
}

export function Navigation({ activeView, onViewChange, isAdmin = false, onQuickCapture }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCamera, setShowCamera] = useState(false);

  const citizenMenuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'my-reports', label: 'My Reports', icon: FileText },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const adminMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'all-issues', label: 'Issues', icon: FileText },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const menuItems = isAdmin ? adminMenuItems : citizenMenuItems;

  const NavItems = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={`flex ${mobile ? 'flex-col space-y-2' : 'flex-row space-x-1'}`}>
      {menuItems.map((item) => {
        const Icon = item.icon;
        return (
          <Button
            key={item.id}
            variant={activeView === item.id ? 'default' : 'ghost'}
            size={mobile ? 'default' : 'sm'}
            onClick={() => {
              onViewChange(item.id);
              if (mobile) setIsOpen(false);
            }}
            className={`${mobile ? 'w-full justify-start' : ''} ${
              activeView === item.id ? 'bg-primary text-primary-foreground' : ''
            }`}
          >
            <Icon className="w-4 h-4 mr-2" />
            {item.label}
          </Button>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="flex items-center justify-between p-4 border-b">
          <h1 className="text-xl font-semibold">CivicReport</h1>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="mt-6">
                <NavItems mobile />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center justify-between p-4 border-b">
        <h1 className="text-xl font-semibold">CivicReport {isAdmin ? 'Admin' : ''}</h1>
        <NavItems />
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t">
        <div className="flex items-center justify-around py-2 px-4 relative">
          {/* Left side navigation items */}
          <div className="flex justify-around flex-1">
            {menuItems.slice(0, 2).map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeView === item.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => onViewChange(item.id)}
                  className="flex-col h-14 px-3"
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs mt-1">{item.label}</span>
                </Button>
              );
            })}
          </div>

          {/* Center Camera Button */}
          {!isAdmin && (
            <div className="absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-1/2">
              <Button
                onClick={() => setShowCamera(true)}
                size="lg"
                className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 shadow-lg border-4 border-background"
              >
                <Camera className="w-6 h-6" />
              </Button>
            </div>
          )}

          {/* Admin Center Button (Map) */}
          {isAdmin && (
            <div className="absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-1/2">
              <Button
                onClick={() => onViewChange('map')}
                size="lg"
                variant={activeView === 'map' ? 'default' : 'secondary'}
                className="w-16 h-16 rounded-full shadow-lg border-4 border-background"
              >
                <Map className="w-6 h-6" />
              </Button>
            </div>
          )}

          {/* Right side navigation items */}
          <div className="flex justify-around flex-1">
            {menuItems.slice(2, 4).map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeView === item.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => onViewChange(item.id)}
                  className="flex-col h-14 px-3"
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs mt-1">{item.label}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Camera Capture Modal */}
      {showCamera && (
        <CameraCapture
          onClose={() => setShowCamera(false)}
          onCapture={(imageData, location) => {
            if (onQuickCapture) {
              onQuickCapture(imageData, location);
            }
            setShowCamera(false);
          }}
        />
      )}
    </>
  );
}