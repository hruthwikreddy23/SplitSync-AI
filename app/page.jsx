import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { FEATURES, STEPS, TESTIMONIALS } from "@/lib/landing";

export default function LandingPage() {
  return (
    <div className="flex flex-col pt-16">

      {/* ───── Hero ───── */}
      <section className="mt-20 pb-16 space-y-12 px-5">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-6">

          <Badge variant="outline" className="bg-indigo-100 text-indigo-700 border-indigo-200">
            Split expenses. Stay in sync.
          </Badge>

          <h1 className="mx-auto max-w-5xl text-4xl font-bold tracking-tight md:text-7xl text-gray-900">
            The easiest way to{" "}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-500 bg-clip-text text-transparent">
              split expenses
            </span>{" "}
            with friends.
          </h1>

          <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed">
            Add expenses, sync balances instantly, and settle up without confusion.
            SplitSync makes group spending simple and transparent.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row justify-center">
            <Button
              asChild
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200"
            >
              <Link href="/dashboard">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-indigo-600 text-indigo-600 hover:bg-indigo-50"
            >
              <Link href="#how-it-works">See How It Works</Link>
            </Button>
          </div>
        </div>

        <div className="container mx-auto max-w-5xl overflow-hidden rounded-2xl shadow-2xl">
          <div className="gradient p-1 aspect-[16/9] rounded-2xl">
            <Image
              src="/heroo.png"
              width={1280}
              height={720}
              alt="Banner"
              className="rounded-xl mx-auto"
              priority
            />
          </div>
        </div>
      </section>


      {/* ───── Features ───── */}
      <section id="features" className="bg-gray-50 py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">

          <Badge variant="outline" className="bg-indigo-100 text-indigo-700 border-indigo-200">
            Features
          </Badge>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900">
            Everything you need to split expenses
          </h2>

          <p className="mx-auto mt-3 max-w-[700px] text-gray-500 md:text-lg">
            Our platform provides all the tools you need to handle shared
            expenses with ease.
          </p>

          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ title, Icon, description }) => (
              <Card
                key={title}
                className="flex flex-col items-center space-y-4 p-6 text-center hover:shadow-xl transition duration-300"
              >
                <div className="rounded-full p-3 bg-indigo-100">
                  <Icon className="h-6 w-6 text-indigo-600" />
                </div>

                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="text-gray-500">{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* ───── How it works ───── */}
      <section id="how-it-works" className="py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">

          <Badge variant="outline" className="bg-indigo-100 text-indigo-700 border-indigo-200">
            How It Works
          </Badge>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900">
            Splitting expenses has never been easier
          </h2>

          <p className="mx-auto mt-3 max-w-[700px] text-gray-500 md:text-lg">
            Follow these simple steps to start tracking and splitting expenses
            with friends.
          </p>

          <div className="mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-3">
            {STEPS.map(({ label, title, description }) => (
              <div key={title} className="flex flex-col items-center space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-xl font-bold text-indigo-600">
                  {label}
                </div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="text-gray-500 text-center">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ───── Testimonials ───── */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">

          <Badge variant="outline" className="bg-indigo-100 text-indigo-700 border-indigo-200">
            Testimonials
          </Badge>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900">
            What our users are saying
          </h2>

          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map(({ quote, name, role, image }) => (
              <Card key={name} className="flex flex-col justify-between hover:shadow-xl transition">
                <CardContent className="space-y-4 p-6">
                  <p className="text-gray-500">{quote}</p>

                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarImage src={image} alt={name} />
                      <AvatarFallback className="uppercase">
                        {name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="text-left">
                      <p className="text-sm font-medium">{name}</p>
                      <p className="text-sm text-muted-foreground">{role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* ───── Call-to-Action ───── */}
      <section className="py-24 gradient">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-6">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl text-white">
            Ready to simplify expense sharing?
          </h2>

          <p className="mx-auto max-w-[600px] text-indigo-100 md:text-lg">
            Join thousands of users who have made splitting expenses
            stress-free.
          </p>

          <Button
            asChild
            size="lg"
            className="bg-white text-indigo-700 hover:bg-gray-100 shadow-lg"
          >
            <Link href="/dashboard">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>


      {/* ───── Footer ───── */}
      <footer className="border-t bg-gray-50 py-12 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} SplitSync. All rights reserved.
      </footer>
    </div>
  );
}