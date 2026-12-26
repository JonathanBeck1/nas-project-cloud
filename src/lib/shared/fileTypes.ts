import type { FileClassification, FileFamily, FilePreviewKind } from "./types";

const CAD_LABELS: Record<string, string> = {
  "3mf": "3MF Project",
  stl: "STL Model",
  step: "STEP Model",
  stp: "STEP Model",
  obj: "OBJ Model",
  f3d: "Fusion 360 Design",
  bgcode: "Binary G-code",
  ufp: "UltiMaker Format Package",
  ply: "PLY Model",
  glb: "Binary glTF Model",
  gltf: "glTF Model",
  amf: "Additive Manufacturing File",
  scad: "OpenSCAD Script",
  fcstd: "FreeCAD Document",
  dxf: "DXF Drawing",
  iges: "IGES Model",
  igs: "IGES Model",
  sldprt: "SolidWorks Part",
  sldasm: "SolidWorks Assembly",
  ipt: "Inventor Part",
  iam: "Inventor Assembly",
  skp: "SketchUp Model",
  "3dm": "Rhino Model",
  ctb: "CHITUBOX Resin Print",
  goo: "Goo Resin Print",
  pwmx: "Photon Mono X Resin Print",
  sl1: "Prusa SL1 Resin Print",
  kicad_pcb: "KiCad PCB Layout",
  kicad_sch: "KiCad Schematic",
  kicad_pro: "KiCad Project"
};

const LABELS: Record<string, string> = {
  ...CAD_LABELS,
  webm: "WebM Video",
  mp4: "MP4 Video",
  mov: "QuickTime Video",
  png: "PNG Image",
  jpg: "JPEG Image",
  jpeg: "JPEG Image",
  tiff: "TIFF Image",
  tif: "TIFF Image",
  pdf: "PDF Document",
  zip: "ZIP Archive",
  "7z": "7Z Archive",
  dmg: "macOS Disk Image",
  exe: "Windows Executable"
};

const FAMILIES: Record<FileFamily, Set<string>> = {
  cad: new Set([...Object.keys(CAD_LABELS), "blend", "gcode"]),
  image: new Set(["png", "jpg", "jpeg", "tiff", "tif", "gif", "webp", "heic", "svg"]),
  video: new Set(["webm", "mp4", "mov", "mkv", "avi", "m4v"]),
  document: new Set(["pdf", "doc", "docx", "xls", "xlsx", "txt", "md", "csv"]),
  archive: new Set(["zip", "7z", "rar", "tar", "gz"]),
  software: new Set(["dmg", "exe", "msi", "pkg", "appimage"]),
  other: new Set()
};

// The kind a file's preview is queued and stored under, or null when nothing can preview it.
// Among documents only PDFs have a renderer. Among CAD files, 3MF and G-code carry a thumbnail and STL gets drawn.
export function previewKindForFile(file: { family: FileFamily; extension: string }): FilePreviewKind | null {
  if (file.family === "image" || file.family === "video") {
    return file.family;
  }
  const extension = file.extension.toLowerCase();
  if (file.family === "cad" && (extension === "3mf" || extension === "gcode" || extension === "stl")) {
    return "cad";
  }
  return file.family === "document" && extension === "pdf" ? "document" : null;
}

export function classifyFile(filename: string): FileClassification {
  const extension = extensionFromName(filename);
  const family = familyForExtension(extension);
  const label = LABELS[extension] ?? `${extension.toUpperCase()} File`;

  return { extension, family, label };
}

export function extensionFromName(filename: string): string {
  const lastSegment = filename.split(/[\\/]/).pop() ?? filename;
  const dotIndex = lastSegment.lastIndexOf(".");
  if (dotIndex < 0 || dotIndex === lastSegment.length - 1) {
    return "file";
  }

  return lastSegment.slice(dotIndex + 1).toLowerCase();
}

function familyForExtension(extension: string): FileFamily {
  for (const [family, extensions] of Object.entries(FAMILIES) as Array<[FileFamily, Set<string>]>) {
    if (extensions.has(extension)) {
      return family;
    }
  }

  return "other";
}
