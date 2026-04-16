import React from 'react'
import Explorebtn from "@/components/Explorebtn";
import EventCard from "@/components/EventCard";

import { events } from "@/lib/constants";

const Page = () => {
    return (
        <section  >
            <h1 className="text-center ">the Hub for every Dev Event  <br/> that you Can't Miss</h1>
            <p className="text-center mt-5"> Hackathons , Meetups and Conferences , all in one place </p>
            <Explorebtn />

            <div className="mt-3 space-y-7">
                   <h3>Featured Events</h3>
                <ul className="events">
                    {
                        events.map((event)=>(
                            <li  key={event.title}>
                                <EventCard {...event} />
                            </li>
                        ))
                    }
                </ul>
            </div>
        </section>

    )
}
export default Page
