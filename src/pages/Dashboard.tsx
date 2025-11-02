import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import SweetCard from "@/components/SweetCard";
import Navbar from "@/components/Navbar";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Sweet {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  image_url?: string;
  description?: string;
}

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [filteredSweets, setFilteredSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchSweets();
    }
  }, [user]);

  useEffect(() => {
    filterSweets();
  }, [searchTerm, categoryFilter, sweets]);

  const fetchSweets = async () => {
    try {
      const { data, error } = await supabase
        .from("sweets")
        .select("*")
        .order("name");

      if (error) throw error;

      setSweets(data || []);

      const uniqueCategories = Array.from(
        new Set(data?.map((s) => s.category) || [])
      );
      setCategories(uniqueCategories);
    } catch (error: any) {
      toast.error("Failed to fetch sweets");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterSweets = () => {
    let filtered = sweets;

    if (searchTerm) {
      filtered = filtered.filter(
        (sweet) =>
          sweet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          sweet.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter((sweet) => sweet.category === categoryFilter);
    }

    setFilteredSweets(filtered);
  };

  const handlePurchase = async (sweetId: string) => {
    try {
      const sweet = sweets.find((s) => s.id === sweetId);
      if (!sweet || sweet.quantity === 0) {
        toast.error("This sweet is out of stock");
        return;
      }

      const { data, error } = await supabase.rpc("purchase_sweet", {
        _user_id: user!.id,
        _sweet_id: sweetId,
        _qty: 1,
      });

      if (error) {
        console.error("RPC Error:", error);
        toast.error("Purchase failed");
        return;
      }

      toast.success("Purchase successful!");
      await fetchSweets(); // live refresh
    } catch (error: any) {
      toast.error(error.message || "Failed to complete purchase");
      console.error("Purchase error:", error);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome to Sweet Shop</h1>
          <p className="text-muted-foreground">
            Discover and purchase delicious sweets
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search sweets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {filteredSweets.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No sweets found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSweets.map((sweet) => (
              <SweetCard
                key={sweet.id}
                id={sweet.id}
                name={sweet.name}
                category={sweet.category}
                price={sweet.price}
                quantity={sweet.quantity}
                imageUrl={sweet.image_url}
                description={sweet.description}
                onPurchase={handlePurchase}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
