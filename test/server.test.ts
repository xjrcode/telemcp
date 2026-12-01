import { describe, expect, it } from "vitest";
import { allowedHostsFor, parseAllowedHosts } from "../src/server.js";

describe("TELEMCP_ALLOWED_HOSTS", () => {
  it("is empty when unset or blank", () => {
    expect(parseAllowedHosts(undefined)).toEqual([]);
    expect(parseAllowedHosts("")).toEqual([]);
    expect(parseAllowedHosts(" , ")).toEqual([]);
  });

  it("splits on commas, trims and lowercases", () => {
    expect(parseAllowedHosts(" MCP.Example.com ,b.example.com:8443,")).toEqual(["mcp.example.com", "b.example.com:8443"]);
  });

  it("always keeps the local hosts for the port and adds the extra ones once", () => {
    expect(allowedHostsFor(8788)).toEqual(["127.0.0.1:8788", "localhost:8788", "[::1]:8788"]);
    expect(allowedHostsFor(8788, ["mcp.example.com", "mcp.example.com", "localhost:8788"])).toEqual([
      "127.0.0.1:8788",
      "localhost:8788",
      "[::1]:8788",
      "mcp.example.com",
    ]);
  });
});
