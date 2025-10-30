import { useState } from "react";
import { Delete } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

export function Calculator() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  // Handle number button clicks
  const handleNumberClick = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  // Handle decimal point
  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplay("0.");
      setWaitingForNewValue(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  // Handle operation buttons (+, -, ×, ÷)
  const handleOperation = (op: string) => {
    const currentValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = performCalculation();
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperation(op);
    setWaitingForNewValue(true);
  };

  // Perform calculation based on operation
  const performCalculation = (): number => {
    const current = parseFloat(display);
    const previous = previousValue || 0;

    if (operation === "+") {
      return previous + current;
    } else if (operation === "-") {
      return previous - current;
    } else if (operation === "×") {
      return previous * current;
    } else if (operation === "÷") {
      if (current === 0) {
        return 0; // Prevent division by zero
      }
      return previous / current;
    }

    return current;
  };

  // Handle equals button
  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const result = performCalculation();
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  // Clear all
  const handleClear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  // Delete last character
  const handleDelete = () => {
    if (display.length === 1) {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  // Handle percentage
  const handlePercentage = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  // Toggle positive/negative
  const handleToggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(value * -1));
  };

  const buttons = [
    { label: "C", type: "function", action: handleClear, variant: "secondary" as const },
    { label: "±", type: "function", action: handleToggleSign, variant: "secondary" as const },
    { label: "%", type: "function", action: handlePercentage, variant: "secondary" as const },
    { label: "÷", type: "operator", action: () => handleOperation("÷"), variant: "default" as const },
    
    { label: "7", type: "number", action: () => handleNumberClick("7"), variant: "outline" as const },
    { label: "8", type: "number", action: () => handleNumberClick("8"), variant: "outline" as const },
    { label: "9", type: "number", action: () => handleNumberClick("9"), variant: "outline" as const },
    { label: "×", type: "operator", action: () => handleOperation("×"), variant: "default" as const },
    
    { label: "4", type: "number", action: () => handleNumberClick("4"), variant: "outline" as const },
    { label: "5", type: "number", action: () => handleNumberClick("5"), variant: "outline" as const },
    { label: "6", type: "number", action: () => handleNumberClick("6"), variant: "outline" as const },
    { label: "-", type: "operator", action: () => handleOperation("-"), variant: "default" as const },
    
    { label: "1", type: "number", action: () => handleNumberClick("1"), variant: "outline" as const },
    { label: "2", type: "number", action: () => handleNumberClick("2"), variant: "outline" as const },
    { label: "3", type: "number", action: () => handleNumberClick("3"), variant: "outline" as const },
    { label: "+", type: "operator", action: () => handleOperation("+"), variant: "default" as const },
    
    { label: "0", type: "number", action: () => handleNumberClick("0"), variant: "outline" as const, span: 2 },
    { label: ".", type: "decimal", action: handleDecimal, variant: "outline" as const },
    { label: "=", type: "equals", action: handleEquals, variant: "default" as const },
  ];

  return (
    <Card className="w-full max-w-sm bg-card/95 backdrop-blur-sm shadow-2xl border-2">
      <CardContent className="p-6 space-y-4">
        {/* Calculator Header */}
        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold text-primary">Calculator</h1>
          <p className="text-sm text-muted-foreground">Basic Operations</p>
        </div>

        {/* Display Screen */}
        <div className="bg-secondary/50 rounded-2xl p-6 border-2 border-border shadow-inner">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs text-muted-foreground">
              {previousValue !== null && operation
                ? `${previousValue} ${operation}`
                : " "}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleDelete}
              className="h-6 w-6"
            >
              <Delete className="h-4 w-4" />
            </Button>
          </div>
          <div className="text-right text-4xl font-bold text-foreground break-all">
            {display.length > 12 ? display.slice(0, 12) + "..." : display}
          </div>
        </div>

        {/* Button Grid */}
        <div className="grid grid-cols-4 gap-3">
          {buttons.map((button, index) => (
            <Button
              key={index}
              variant={button.variant}
              onClick={button.action}
              className={`h-16 text-xl font-semibold transition-all hover:scale-105 ${
                button.span === 2 ? "col-span-2" : ""
              } ${
                button.type === "operator" || button.type === "equals"
                  ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                  : ""
              } ${
                button.type === "function"
                  ? "bg-secondary hover:bg-secondary/80"
                  : ""
              }`}
            >
              {button.label}
            </Button>
          ))}
        </div>

        {/* Footer Info */}
        <div className="text-center text-xs text-muted-foreground pt-2">
          Click buttons or use keyboard for input
        </div>
      </CardContent>
    </Card>
  );
}
