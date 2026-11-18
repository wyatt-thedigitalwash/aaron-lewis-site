import {
  ARTIST_PAGE,
  PLAY_MY_CITY_URL,
  eventName,
  formatEventDate,
  formatLocation,
  getUpcomingEvents,
  notifyUrl,
  rsvpUrl,
  ticketUrl,
} from "@/lib/bandsintown";

// Server-rendered tour list (replaces the Bandsintown widget, which loaded
// Bandsintown's own tracking in the visitor's browser before consent).
// Matches the widget as styled for this site: desktop rows are
// date + event on the left, city right-aligned, then RSVP (outlined) and
// Tickets (accent); mobile stacks date / event / city with the two buttons
// side by side underneath.

const FONT = { fontFamily: '"minion-pro", serif' };
const btn =
  "flex items-center justify-center rounded-[2px] px-[14px] py-[8px] text-[13px] uppercase leading-[1.2] tracking-[0.04em] transition-colors md:w-[150px]";

export default async function TourDates({ limit, playMyCity = false }: { limit?: number; playMyCity?: boolean }) {
  const events = (await getUpcomingEvents()).slice(0, limit ?? 1000);

  return (
    <div className="px-[10px]" style={FONT}>
      {events.length === 0 ? (
        <p className="py-10 text-center text-[var(--ink)]">
          No upcoming dates.{" "}
          <a href={ARTIST_PAGE} target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--accent)]">
            Follow on Bandsintown
          </a>{" "}
          to hear about new shows.
        </p>
      ) : (
        <ul>
          {events.map((event) => {
            const tickets = ticketUrl(event);
            return (
              <li
                key={event.id}
                className="flex flex-col gap-1 border-b border-[var(--rule)] py-[22px] md:flex-row md:items-center md:gap-6 md:py-[17px]"
              >
                <a
                  href={event.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 flex-col gap-1 text-[var(--ink)] hover:text-[var(--accent)] md:flex-1 md:flex-row md:items-baseline md:gap-4"
                >
                  <span className="font-medium md:min-w-[86px] md:whitespace-nowrap">{formatEventDate(event.datetime)}</span>
                  <span>{eventName(event)}</span>
                </a>
                <span className="text-[var(--ink-muted)] md:whitespace-nowrap md:text-right">{formatLocation(event.venue)}</span>
                <div className="mt-4 grid grid-cols-2 gap-[10px] md:mt-0 md:flex md:gap-[23px]">
                  <a
                    href={rsvpUrl(event)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btn} border border-[var(--ink)] py-[10px] font-medium text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] md:py-[8px]`}
                  >
                    RSVP
                  </a>
                  <a
                    href={tickets ?? notifyUrl(event)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btn} border border-[var(--accent)] bg-[var(--accent)] py-[10px] font-bold text-white hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)] md:px-[24px] md:py-[8px]`}
                  >
                    {tickets ? "Tickets" : "Notify Me"}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {playMyCity && (
        <div className="mt-8 flex justify-center">
          <a
            href={PLAY_MY_CITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[2px] border border-[var(--ink)] px-8 py-3 text-[13px] uppercase tracking-[0.04em] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]"
          >
            Play My City
          </a>
        </div>
      )}
    </div>
  );
}
