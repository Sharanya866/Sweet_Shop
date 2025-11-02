import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";

interface SweetCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  description?: string;
  onPurchase: (id: string) => void;
}

const SweetCard = ({
  id,
  name,
  category,
  price,
  quantity,
  imageUrl,
  description,
  onPurchase,
}: SweetCardProps) => {
  const isOutOfStock = quantity === 0;

  return (
    <Card className="overflow-hidden hover:shadow-[var(--shadow-candy)] transition-all duration-300 h-full flex flex-col">
      <div className="h-48 overflow-hidden bg-muted">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: "var(--gradient-sweet)" }}
          >
            <span className="text-6xl">🍬</span>
          </div>
        )}
      </div>

      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl">{name}</CardTitle>
          <Badge variant="secondary">{category}</Badge>
        </div>
        {description && (
          <p className="text-sm text-muted-foreground mt-2">{description}</p>
        )}
      </CardHeader>

      <CardContent className="flex-grow">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary">
            ${price.toFixed(2)}
          </span>
          <span
            className={`text-sm ${
              isOutOfStock ? "text-destructive" : "text-muted-foreground"
            }`}
          >
            {isOutOfStock ? "Out of Stock" : `${quantity} in stock`}
          </span>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          className="w-full"
          onClick={() => onPurchase(id)}
          disabled={isOutOfStock}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {isOutOfStock ? "Out of Stock" : "Purchase"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default SweetCard;
