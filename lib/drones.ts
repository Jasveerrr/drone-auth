export interface Drone {
  id: string;
  name: string;
  image: string;
  status: "active" | "coming";
  highlight?: boolean;
  description?: string;
  efficiency?: number;
}

export const drones: Drone[] = [
  {
    id: "f450",
    name: "F450 Quadcopter X",
    image: "/IMG0.png",
    status: "active",
    highlight: true,
    description: "Custom-built agricultural drone used in DroneX system",
    efficiency: 1.0,
  },
  {
    id: "j150",
    name: "EAVision J150",
    image: "/IMG2.png",
    status: "coming",
    efficiency: 1.2,
  },
  {
    id: "j70",
    name: "EAVision J70",
    image: "/IMG3.png",
    status: "coming",
    efficiency: 0.9,
  },
  {
    id: "t50",
    name: "DJI Agras T50",
    image: "/IMG4.png",
    status: "coming",
    efficiency: 1.5,
  },
  {
    id: "t40",
    name: "DJI Agras T40",
    image: "/IMG5.png",
    status: "coming",
    efficiency: 1.3,
  },
];
