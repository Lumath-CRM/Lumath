import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout("routes/main-layout.tsx", [
        index("routes/home.tsx"),
        route("contacts", "routes/contacts.tsx"),
        route("network", "routes/network.tsx"),

        layout("routes/settings/settings-layout.tsx", [
            route("settings", "routes/settings/settings-general.tsx"),
            route("settings/users", "routes/settings/settings-users.tsx"),
            route("settings/tags", "routes/settings/settings-tags.tsx"),
            route("settings/personalization", "routes/settings/settings-personalization.tsx"),
            route("settings/security", "routes/settings/settings-security.tsx"),
            route("settings/data", "routes/settings/settings-data.tsx"),
            route("settings/network", "routes/settings/settings-network.tsx"),
        ]),
    ]),
    route("login", "routes/login.tsx"),
] satisfies RouteConfig;
