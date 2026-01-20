import { Button } from "antd";
import { useEffect, useReducer } from "react";

const Comp = () => {
  const [, triggerRerender] = useReducer((value) => !value, true);

  useEffect(() => {
    const interval = setInterval(triggerRerender, 3000);
    return () => clearInterval(interval);
  }, []);

  return <Button type="primary">Meow</Button>;
};

export function App() {
  // 700 Buttons to make memory leak more visible
  return Array.from({ length: 700 }).map((_, index) => <Comp key={index} />);
}
