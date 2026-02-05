import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "Weather Data Fetcher",
  version: "1.0.0",
});


async function getWeatherDataByCityName(city) {
  if (city.toLowerCase() === "patiala") {
    return { temp: "30°C", forecast: "Chances of high rain" };
  }

  if (city.toLowerCase() === "delhi") {
    return { temp: "25°C", forecast: "No chances of rain" };
  }

  if (city.toLowerCase() === "prayagraj") {
    return { temp: "27°C", forecast: "Chances of wind" };
  }

  return { error: "Unable to get data" };
}


server.registerTool(
  "getWeatherDataByCityName",
  {
    city: z.string(),
  },
  async ({ city }) => {
    const data = await getWeatherDataByCityName(city);

    return {
      content: [
        {
          type: "text",
          text: data.error
            ? data.error
            : `Temperature: ${data.temp}\nForecast: ${data.forecast}`,
        },
      ],
    };
  }
);


async function init() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

init();
