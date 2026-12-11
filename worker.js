export default {
  fetch() {
    return new Response("<h1>AMBER VPN</h1>", {
      headers: { "content-type": "text/html" },
    });
  },
};
