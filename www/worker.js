// www.armedias.com -> armedias.com, keeping the path and query.
export default {
  fetch(request) {
    const { pathname, search } = new URL(request.url);
    return new Response(null, { status: 301, headers: { Location: `https://armedias.com${pathname}${search}` } });
  },
};
