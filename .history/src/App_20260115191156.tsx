import "./App.css";
import { Button } from "./lib/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./lib/components/card";

function App() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 gap-8">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-4xl font-bold text-foreground">
          Tafadzwa UI Library
        </h1>
        <p className="text-muted-foreground">
          Professional-grade React components with Vite & Tailwind
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle>Button Gallery</CardTitle>
            <CardDescription>M migrated from Portfolio project</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground">
              Interact with buttons to test states.
            </p>
          </CardFooter>
        </Card>

        {/* <Card>
          <CardHeader>
            <CardTitle>Card Component</CardTitle>
            <CardDescription>Testing layout and typography</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">
              This card demonstrates the nested component structure and theme
              colors. The library is now fully decoupled from the portfolio
              project.
            </p>
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            <Button variant="outline" size="sm">
              Cancel
            </Button>
            <Button size="sm">Submit</Button>
          </CardFooter>
        </Card> */}
      </div>
    </div>
  );
}

export default App;
