import {
    type RouteConfig,
    route,
    index,
    layout,
    prefix,
} from "@react-router/dev/routes";

export default [



    layout("./layouts/layout.tsx", [
        index("./routes/home.tsx"),
        route("about", "./routes/about.tsx"),
        route("services", "./routes/services.tsx"),
    ]),


] satisfies RouteConfig;
