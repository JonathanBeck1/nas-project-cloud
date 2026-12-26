import { describe, expect, it } from "vitest";
import { classifyFile, previewKindForFile } from "@/lib/shared/fileTypes";

describe("classifyFile", () => {
  it("classifies CAD and 3D print files", () => {
    expect(classifyFile("bracket.stl")).toEqual({
      extension: "stl",
      family: "cad",
      label: "STL Model"
    });
    expect(classifyFile("fixture.3mf")).toEqual({
      extension: "3mf",
      family: "cad",
      label: "3MF Project"
    });
  });

  it.each([
    ["bgcode", "Binary G-code"],
    ["ufp", "UltiMaker Format Package"],
    ["ply", "PLY Model"],
    ["glb", "Binary glTF Model"],
    ["gltf", "glTF Model"],
    ["amf", "Additive Manufacturing File"],
    ["scad", "OpenSCAD Script"],
    ["fcstd", "FreeCAD Document"],
    ["dxf", "DXF Drawing"],
    ["iges", "IGES Model"],
    ["igs", "IGES Model"],
    ["sldprt", "SolidWorks Part"],
    ["sldasm", "SolidWorks Assembly"],
    ["ipt", "Inventor Part"],
    ["iam", "Inventor Assembly"],
    ["skp", "SketchUp Model"],
    ["3dm", "Rhino Model"],
    ["ctb", "CHITUBOX Resin Print"],
    ["goo", "Goo Resin Print"],
    ["pwmx", "Photon Mono X Resin Print"],
    ["sl1", "Prusa SL1 Resin Print"],
    ["kicad_pcb", "KiCad PCB Layout"],
    ["kicad_sch", "KiCad Schematic"],
    ["kicad_pro", "KiCad Project"]
  ])("classifies .%s files as CAD regardless of case", (extension, label) => {
    for (const suffix of [extension, extension.toUpperCase()]) {
      const file = classifyFile(`project.v2.${suffix}`);
      expect(file).toEqual({ extension, family: "cad", label });
      expect(previewKindForFile(file)).toBeNull();
    }
  });

  it("classifies media files", () => {
    expect(classifyFile("render.webm").family).toBe("video");
    expect(classifyFile("scan.tiff").family).toBe("image");
    expect(classifyFile("thumbnail.png").family).toBe("image");
  });

  it("falls back to generic binary files", () => {
    expect(classifyFile("machine.jlb")).toEqual({
      extension: "jlb",
      family: "other",
      label: "JLB File"
    });
  });
});
