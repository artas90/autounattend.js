export type Effect =
  | "AnimateMinMax"            // Animate windows when minimizing and maximizing
  | "ComboBoxAnimation"        // Slide open combo boxes
  | "ControlAnimations"        // Animate controls and elements inside windows
  | "CursorShadow"             // Show shadows under mouse pointer
  | "DragFullWindows"          // Show window contents while dragging
  | "DropShadow"               // Show shadows under windows
  | "DWMAeroPeekEnabled"       // Enable Peek
  | "DWMSaveThumbnailEnabled"  // Save taskbar thumbnail previews
  | "FontSmoothing"            // Smooth edges of screen fonts
  | "ListBoxSmoothScrolling"   // Smooth-scroll list boxes
  | "ListviewAlphaSelect"      // Show translucent selection rectangle
  | "ListviewShadow"           // Use drop shadows for icon labels on the desktop
  | "MenuAnimation"            // Fade or slide menus into view
  | "SelectionFade"            // Fade out menu items after clicking
  | "TaskbarAnimations"        // Animations in the taskbar
  | "ThumbnailsOrIcon"         // Show thumbnails instead of icons
  | "TooltipAnimation"         // Fade or slide ToolTips into view

export type TODO_EffectsMode =
  | "Default"      // Use default settings chosen by Windows
  | "Appearance"   // Adjust for best appearance
  | "Performance"  // Adjust for best performance
  | "Custom"       // Use custom settings
