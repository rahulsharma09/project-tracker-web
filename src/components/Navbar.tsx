"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { post } from "@/actions/common";
import { LOGOUT } from "@/constants/API_Endpoints";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const handleLogout = async () => {
    try {
      await post(LOGOUT, {});
      window.location.reload();
    } catch (error) {
      toast.error("Something went wrong");
    }
  };
  return (
    <div className="flex justify-between items-center px-8 py-4 shadow-md">
      <h1 className="text-2xl font-bold">PROJECT TRACKER</h1>
      <div>
        <Button
          variant="outline"
          onClick={toggleTheme}
          className="p-2 rounded border"
        >
          {theme === "light" ? "Dark" : "Light"} Mode
        </Button>
        <Button variant="link" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </div>
  );
};

export default Navbar;
