import React from "react";
import { Meteors } from "@/components/ui/meteors";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"


function page() {
  return (
    <div className="flex flex-wrap relative justify-center items-center mt-40 ">
      <div className="flex relative h-full max-w-xl">
        <div className="absolute inset-0 h-full  scale-[0.8] transform rounded-full bg-red-500 bg-linear-to-r from-blue-500 to-teal-500 blur-3xl" />
        <div className="relative flex h-full flex-col items-start justify-end overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 px-4 py-8 shadow-xl">
          <div className="mb-4 flex h-5 w-5 items-center justify-center rounded-full border border-gray-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="h-2 w-2 text-gray-300"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 4.5l15 15m0 0V8.25m0 11.25H8.25"
              />
            </svg>
          </div>
 

                <Card className="w-full max-w-sm">
                      <CardHeader>
                        <CardTitle>Contact Us</CardTitle>
                        <CardDescription>
                          Enter your email below to send us your valuable feedback
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <form>
                          <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                              <Label htmlFor="email">Email</Label>
                              <Input
                                id="email"
                                type="email"
                                placeholder="m@example.com"
                                required
                              />
                            </div>
                            <div className="grid gap-2 h-40">
                              <div className="flex items-center ">
                                <Label htmlFor="feedback">feed back</Label>
                              </div>
                              <Input className="h-30 w-70" id="feedback" type="text" required />
                            </div>
                          </div>
                        </form>
                      </CardContent>
                      <CardFooter className="flex-col gap-2">
                        <Button type="submit" className="w-full">
                          send
                        </Button>
                      </CardFooter>
                    </Card>
          
          <Meteors number={102} />
        </div>
      </div>
    </div>
  )
}

export default page