import next from "eslint-config-next";

const config = [...next, { ignores: [".next/**", "qa/**", "audit/**"] }];
export default config;
