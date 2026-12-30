import { QuoteIcon } from '@radix-ui/react-icons';

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@first2apply/ui';
import Autoplay from 'embla-carousel-autoplay';

type Review = {
  title: string;
  details: string;
  source: { href: string; name: string };
};

const reviews: Review[] = [
  {
    title: 'Great Job Search Tool - Highly Recommend',
    details:
      "I started off with the free version and quickly progressed to the paid Pro version. For me, well worth the money. The AI filter does a good job of filtering out all the job posts that fall outside of the criteria you yourself specify. Use everyday language to describe the jobs you are searching for … and those you want excluded. Fine tune your AI Filter based on results. The recent upgrade increased the AI search facility to 1000 characters. A huge improvement and far more than I find I need. I've started using the Beta Google Search option which allows you to search ATS sites directly. This is working pretty well. First2Apply will tell you when one of your searches isn't working. It's easy to reset the search. Sometimes it's caused by Google questioning unusual activity which you can resolve in the usual way. First2Apply has already saved me hours of searching and filtering myself Hence the reason for taking the time to write this review!!",
    source: {
      href: 'https://apps.microsoft.com/detail/9nk18wv87sv2?hl=en-us&gl=US',
      name: 'MS Store Reviews',
    },
  },
  {
    title: 'This is AWESOME',
    details:
      'Only been using the application for a day, but I can already tell it blows the competition out of the water. I love the automatic refresh on the searches and how the application filters out applications via keyword (and which keywords filtered out a particular application). Very intuitive, great product!',
    source: {
      href: 'https://first2apply.com/',
      name: 'Internal Feedback',
    },
  },
  {
    title: 'Helped me find a job within a few days of installing!',
    details:
      "After being able to only send out about 5-10 applications a day, which usually took me about 3 hours of parsing through a bunch of suggestions that simply weren't relevant to me, this app immensely increased my productivity! I was able to send out about 30-40 applications most days, in the course of about 2 hours. It also found jobs that I would've otherwise not seen! But most importantly, it allowed me to be one of the first applicants (I believe I was within the first 5) to a particular job, which I am sure was instrumental in me then landing that position!",
    source: {
      href: 'https://apps.microsoft.com/detail/9nk18wv87sv2?hl=en-us&gl=US',
      name: 'MS Store Reviews',
    },
  },
  {
    title: 'Where can I leave a review for First2Apply?',
    details:
      "I want to leave a review as this App has been a powerful tool for me over the past several months. I just recommended it to my FB group for women in tech and I know several have downloaded it. I want to spread the word further. I start a new role on 12/2/24 and it was because I was one of the first resume's in the recruiters pile. Wouldn't have happened without this application. Where can I leave a review? Everyone whose searching for work should be using First2Apply. For real.",
    source: {
      href: 'https://www.reddit.com/r/first2apply/comments/1gugtme/where_can_i_leave_a_review_for_first2apply/',
      name: 'Reddit',
    },
  },
  {
    title: 'First 2 Apply worked for me!',
    details: `I GOT A JOB! It took a long time to find the right program that didn't "mass apply" and that gave you results quickly and orderly. The application helped me a lot to be able to filter and apply quickly and efficiently. My trick was to use the application to search and find jobs quickly then use Simplify to be able to tailor my resume quickly. It was a win-win and I HIGHLY recommend this program. It was a game changer getting ahead of a lot of applications and having the frequent notifications when things came in were great. I think this is how I was able to increase my interview rate and I was able to finally land a job after 12 months and thousands of applications. For the record, I applied to 329 jobs manually with this program. They listen to feedback as well and are very quick with any issues you might have. I think this is the best app out there to get. Thank you again. I will be recommending this program!`,
    source: {
      href: 'https://www.reddit.com/r/first2apply/comments/1h83xgm/first_2_apply_worked_for_me/',
      name: 'Reddit',
    },
  },
];

export function FeedbackSection() {
  return (
    <section id="feedback" className="relative mt-[10vh] bg-muted dark:bg-card/60 md:mt-[20vh]">
      <QuoteIcon className="absolute left-1 top-2 h-10 w-10 text-foreground/80 sm:top-10 sm:h-16 sm:w-16" />
      <Carousel
        className="mx-auto flex max-w-7xl flex-col justify-center py-12 xs:py-32"
        opts={{ loop: true }}
        plugins={[
          Autoplay({
            delay: 8000,
            stopOnMouseEnter: true,
          }),
        ]}
      >
        <CarouselContent>
          {reviews.map((review, index) => (
            <CarouselItem key={index} className="flex flex-col justify-center px-10 sm:px-16">
              <p className="block text-balance text-2xl font-medium sm:text-3xl">{review.title}</p>
              <p className="mt-4 block text-base sm:text-justify sm:text-lg">{review.details} </p>
              <a href={review.source.href} className="mt-4 text-muted-foreground">
                Source: {review.source.name}
              </a>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-10 hidden items-center justify-between px-14 md:flex">
          <div className="flex items-center gap-2">
            <CarouselPrevious className="relative bottom-auto left-0 right-auto top-0 translate-y-0" />
            Back
          </div>
          <div className="flex items-center gap-2">
            Next
            <CarouselNext className="relative bottom-auto left-0 right-auto top-0 translate-y-0" />
          </div>
        </div>
      </Carousel>
      <QuoteIcon className="absolute bottom-2 right-1 h-10 w-10 text-foreground/80 sm:bottom-10 sm:h-16 sm:w-16" />
    </section>
  );
}
