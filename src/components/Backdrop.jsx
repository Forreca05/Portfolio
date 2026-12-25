import { Particles } from "./Particles"

// One sky for the whole page. It stays fixed while the sections scroll over
// it, so the hero and everything below share the same colours and stars.
const Backdrop = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 -z-10 bg-[#090619]
    bg-[radial-gradient(60%_80%_at_78%_35%,rgb(92_51_204/0.30),transparent),radial-gradient(55%_70%_at_8%_100%,rgb(92_51_204/0.16),transparent)]"
  >
    <Particles
      className="absolute inset-0 opacity-70"
      quantity={window.innerWidth < 640 ? 45 : 120}
      ease={80}
    />
  </div>
)

export default Backdrop
