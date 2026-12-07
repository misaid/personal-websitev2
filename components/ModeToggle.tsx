"use client";

// External Imports
import * as React from "react";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";

// Internal Imports
import { Button } from "@/components/ui/button";

/**
 * The ModeToggle component flips between light and dark. The theme starts on the
 * system preference (see ThemeProvider); the first click picks the opposite of
 * whatever is showing, and from then on it is a plain binary toggle.
 * Theme changes are applied instantly (ThemeProvider disables transitions on
 * change), so the icons swap with no animation of their own.
 * @returns ModeToggle {JSX.Element} - A JSX element representing the ModeToggle component.
 */
export default function ModeToggle(): JSX.Element {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <SunIcon className="h-[1.2rem] w-[1.2rem] dark:hidden" />
      <MoonIcon className="hidden h-[1.2rem] w-[1.2rem] dark:block" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
