import { factoryChapters } from "./factory-story-config";

export type CameraFrame = {
  objectPosition: string;
  origin: string;
  scaleFrom: number;
  scaleTo: number;
  panFrom: { x: number; y: number };
  panTo: { x: number; y: number };
};

export type ResponsiveCrop = Pick<CameraFrame, "objectPosition">;

export type CinematicChapter = {
  chapter: (typeof factoryChapters)[number];
  image: string;
  altVi: string;
  altEn: string;
  desktop: CameraFrame;
  mobile: ResponsiveCrop;
};

const storyImages: Omit<CinematicChapter, "chapter">[] = [
  {
    image: "/images/cinematic/Master Image.png",
    altVi: "Toàn cảnh nhà máy hiện đại với dây chuyền sản xuất, robot và đội ngũ vận hành",
    altEn: "A connected factory floor with production equipment, robotics, and operators",
    desktop: {
      objectPosition: "50% 48%",
      origin: "50% 48%",
      scaleFrom: 1.015,
      scaleTo: 1.085,
      panFrom: { x: 0, y: 0.2 },
      panTo: { x: -0.8, y: -0.35 },
    },
    mobile: { objectPosition: "58% 47%" },
  },
  {
    image: "/images/cinematic/03-manufacturing.png",
    altVi: "Robot công nghiệp làm việc cạnh máy CNC và xe tự hành trong xưởng sản xuất",
    altEn: "An industrial robot working beside a CNC machine and autonomous vehicle",
    desktop: {
      objectPosition: "52% 49%",
      origin: "52% 49%",
      scaleFrom: 1.01,
      scaleTo: 1.09,
      panFrom: { x: 0.2, y: 0.2 },
      panTo: { x: -0.75, y: -0.25 },
    },
    mobile: { objectPosition: "58% 47%" },
  },
  {
    image: "/images/cinematic/02-factory-interior.png",
    altVi: "Không gian xưởng sản xuất rộng với máy móc, robot và công nhân vận hành",
    altEn: "A wide production floor with machinery, robotics, and shop-floor operators",
    desktop: {
      objectPosition: "52% 48%",
      origin: "52% 48%",
      scaleFrom: 1.005,
      scaleTo: 1.075,
      panFrom: { x: 0.35, y: 0.1 },
      panTo: { x: -0.6, y: -0.2 },
    },
    mobile: { objectPosition: "59% 47%" },
  },
  {
    image: "/images/cinematic/05-print-station.png",
    altVi: "Nhân viên dán nhãn truy xuất lên thùng hàng tại trạm in công nghiệp",
    altEn: "An operator applying a traceability label at an industrial print station",
    desktop: {
      objectPosition: "55% 48%",
      origin: "55% 48%",
      scaleFrom: 1.01,
      scaleTo: 1.085,
      panFrom: { x: 0.1, y: 0.05 },
      panTo: { x: -0.65, y: -0.2 },
    },
    mobile: { objectPosition: "66% 47%" },
  },
  {
    image: "/images/cinematic/04-warehouse.png",
    altVi: "Kho hàng công nghiệp với kệ lưu trữ, xe nâng, xe tự hành và băng chuyền",
    altEn: "An industrial warehouse with storage racks, forklifts, autonomous vehicles, and conveyors",
    desktop: {
      objectPosition: "52% 48%",
      origin: "52% 48%",
      scaleFrom: 1.005,
      scaleTo: 1.08,
      panFrom: { x: -0.2, y: 0.1 },
      panTo: { x: -0.9, y: -0.25 },
    },
    mobile: { objectPosition: "61% 46%" },
  },
  {
    image: "/images/cinematic/06-control-center.png",
    altVi: "Đội ngũ điều hành theo dõi dữ liệu sản xuất trên màn hình tại trung tâm điều khiển",
    altEn: "An operations team reviewing production data in a control center",
    desktop: {
      objectPosition: "50% 49%",
      origin: "50% 49%",
      scaleFrom: 1.005,
      scaleTo: 1.075,
      panFrom: { x: 0, y: 0.15 },
      panTo: { x: -0.65, y: -0.2 },
    },
    mobile: { objectPosition: "56% 48%" },
  },
  {
    image: "/images/cinematic/07-connected-ecosystem.png",
    altVi: "Nhà máy và trung tâm điều hành được kết nối trong cùng một hệ sinh thái",
    altEn: "A connected ecosystem spanning the factory floor and its operations center",
    desktop: {
      objectPosition: "52% 49%",
      origin: "52% 49%",
      scaleFrom: 1.005,
      scaleTo: 1.08,
      panFrom: { x: -0.2, y: 0.1 },
      panTo: { x: -0.8, y: -0.15 },
    },
    mobile: { objectPosition: "58% 48%" },
  },
];

export const cinematicChapters: CinematicChapter[] = factoryChapters.map(
  (chapter, index) => ({
    chapter,
    ...storyImages[index],
  }),
);
