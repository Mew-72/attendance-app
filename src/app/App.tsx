import { RouterProvider } from "react-router";
import { router } from "./routes";

export default function App() {
  return (
    <div className="w-full flex items-center justify-center" style={{ height: "100dvh", minHeight: "100dvh" }}>
      <div className="w-full max-w-[448px] relative overflow-hidden" style={{ height: "100dvh" }}>
        <RouterProvider router={router} />
      </div>
    </div>
  );
}
