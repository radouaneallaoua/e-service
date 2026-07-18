import {
  HomeOutlined,
  AppstoreOutlined,
  ShopOutlined,
  BellOutlined,
  ProfileFilled,
  BuildFilled,
  BankOutlined,
  UserOutlined,
  TrademarkCircleFilled,
} from "@ant-design/icons";
import { Avatar } from "antd";
import navBg from "../assets/navbar-bg.png";
import logo from "../assets/logo.jpeg";

const NAV_ITEMS = [
  { key: "accueil", label: "Accueil", icon: <HomeOutlined /> },
  { key: "organisations", label: "Organisations", icon: <ShopOutlined /> },
  { key: "guichets", label: "Guichets", icon: <BankOutlined /> },
  { key: "eservices", label: "e-Services", icon: <AppstoreOutlined /> },
];

export default function TopNavbar() {
  return (
    <header
      className="relative min-h-[300px] md:mb-2 mb-30 bg-[#0d3b8c] bg-cover bg-bottom text-white"
      style={{ backgroundImage: `url(${navBg})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#092a63]/40 via-transparent to-[#092a63]/10" />

      <div className="relative z-10 mx-auto flex flex-col md:flex-row  items-center justify-between px-4 pt-5 md:px-8">
        <img src={logo} alt="Logo" className="h-12 w-13" />
        <div className="flex gap-10 mt-3 ">
          <nav className=" gap-8 mx-auto  flex overflow-x-auto ">
            {NAV_ITEMS.map((item) => {
              const isActive = item.key === "eservices";
              return (
                <a
                  key={item.key}
                  href="#"
                  className={`flex items-center gap-2 border-b-3 pb-3 pt-1 font-medium transition-colors ${
                    isActive
                      ? "border-white text-white"
                      : "border-transparent text-white/70 hover:text-white"
                  }`}
                >
                  <span className={`text-base `}>{item.icon}</span>
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-5 mt-3">
          <div className="flex items-center rounded-full bg-white p-1 ring-1 ring-white/20">
            <button
              type="button"
              className="flex items-center gap-2 rounded-full bg-blue-500 px-4 py-1.5 text-sm font-medium text-white shadow-sm"
            >
              <BankOutlined />
              Partenaire
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-gray-500 "
            >
              <UserOutlined />
              Usager
            </button>
          </div>

          <BellOutlined
            className=" sm:block"
            style={{ color: "#8ba3ff", fontSize: 24 }}
          />

          <div className="flex items-center gap-2">
            <Avatar
              size={40}
              className="min-w-[40px]"
              style={{ backgroundColor: "white" }}
            >
              <span className="text-[#0d3b8c] font-bold text-sm">GM</span>
            </Avatar>
            <span className=" text-sm font-semibold tracking-wide sm:block">
              GHALLAM MOHAMED
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
