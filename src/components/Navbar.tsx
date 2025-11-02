import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Candy, LogOut, ShieldCheck, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const { user, isAdmin, signOut } = useAuth();
  const location = useLocation();

  return (
    <nav className="border-b bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            to="/"
            className="flex items-center space-x-2 hover:opacity-80 transition"
          >
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Candy className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl">Sweet Shop</span>
          </Link>

          <div className="flex items-center space-x-4">
            {user && (
              <>
                {location.pathname !== "/" && (
                  <Link to="/">
                    <Button variant="ghost" size="sm">
                      <Home className="mr-2 h-4 w-4" />
                      Dashboard
                    </Button>
                  </Link>
                )}

                {isAdmin && location.pathname !== "/admin" && (
                  <Link to="/admin">
                    <Button variant="secondary" size="sm">
                      <ShieldCheck className="mr-2 h-4 w-4" />
                      Admin Panel
                    </Button>
                  </Link>
                )}

                <Button variant="outline" size="sm" onClick={signOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
