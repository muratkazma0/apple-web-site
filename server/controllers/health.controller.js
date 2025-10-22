export async function getHealth(request, reply) {
  return {
    status: "ok",
    uptime: process.uptime(),
    timestamp: Date.now(),
  };
}
