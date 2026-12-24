'use client'
import { useEffect, useState } from 'react';

import { StaticImageData } from "next/image";
import Link from "next/link";
import Image from "next/image";



export interface Colors {
  bg: string,
  hover_bg: string,
  border: string,
}

export function Card({ logo, url, name, padded, colors }: { logo: StaticImageData, url: string, name: string, padded: boolean, colors: Colors }) {
  const width = (padded ? 'sm:w-4/5 w-full' : 'w-full')
  const padd = (padded ? 'sm:mt-4 mt-3' : 'sm:mt-14 mt-10')

  return (
    <div className={`sm:w-[650px] sm:h-[86px] w-screen h-[70px] sm:px-0 px-10 flex ${padd} justify-end`}>
      <Link href={url} target={(url === '' ? '_self' : '_blank')} className={
        `
          ${width} p-1 flex h-full sm:justify-start justify-center
          ${colors.border} ${colors.bg} ${url === '' ? 'cursor-not-allowed opacity-50' : colors.hover_bg}
          border-3 rounded-md duration-100
        `
      }>
        <div className="mt-[3px] flex w-full sm:mx-0 mx-4 sm:justify-start justify-between">
          <div className="flex sm:mx-4 sm:h-[64px] sm:w-[64px] h-[48px] w-[48px]">
            <Image className='rounded-md' src={logo} alt={name} />
          </div>
          <div className="items-center text-2xl p-2 flex text-shadow-sm">
            {name}
          </div>
          <div className="h-[32px] w-[32px] " />
        </div>
      </Link>
    </div>
  );
}


interface ContentWrapper {
  renderer: Function,
  data: StreamFull|StreamMinimal|Video|Event,
}

interface StreamFull {
    thumbnail: string,
    url: string,
    title: string,
    date: Date,
}

interface StreamMinimal {
    title: string,
    date: Date,
}

interface Video {
    thumbnail: string,
    title: string,
    date: Date,
}

interface Event {
    title: string,
    date: Date,
    end: Date,
}


export function Schedule() {

  const tmp: Array<ContentWrapper> = [
    { renderer: RenderStreamFull, data: {
        thumbnail: "https://i3.ytimg.com/vi/V5xAJDSc12k/maxresdefault.jpg",
        url: "https://www.youtube.com/@Skoh/videos",
        title: "Un Terraria-like très prometteur ! | Core Keeper",
        date: new Date(Date.now() + 15 * 1000),
      }
    },
    { renderer: RenderStreamMinimal, data: {
        title: "idk, maybe Enshrouded ?",
        date: new Date(Date.now() + 8 * 60 * 60 * 1000),
      }
    },
    { renderer: RenderStreamMinimal, data: {
        title: "idk, maybe Enshrouded again ?",
        date: new Date(Date.now() + (24 + 8) * 60 * 60 * 1000),
      }
    },
    { renderer: RenderVideo, data: {
        thumbnail: "https://i3.ytimg.com/vi/V5xAJDSc12k/maxresdefault.jpg",
        title: "Un Terraria-like très prometteur ! | Core Keeper And this is a very long title",
        date: new Date(Date.now() + (48+8) * 60 * 60 * 1000),
      }
    },
    { renderer: RenderStreamMinimal, data: {
        title: "idk, maybe Enshrouded again ?",
        date: new Date(Date.now() + (24 + 8) * 60 * 60 * 1000),
      }
    },
    { renderer: RenderEvent, data: {
        title: "WOW SUPER EVENT",
        date: new Date(Date.now() + (96+8) * 60 * 60 * 1000),
        end: new Date(Date.now() + (120+8) * 60 * 60 * 1000),
      }
    },
    { renderer: RenderStreamMinimal, data: {
        title: "idk, maybe Enshrouded again ?",
        date: new Date(Date.now() + (24 + 8) * 60 * 60 * 1000),
      }
    },
    { renderer: RenderStreamMinimal, data: {
        title: "idk, maybe Enshrouded again ?",
        date: new Date(Date.now() + (24 + 8) * 60 * 60 * 1000),
      }
    },
  ]

  return (
    <div className="h-200 w-180 overflow-auto [scrollbar-gutter:stable_both-edges] scrollbar-thin">
      <div className="grid gap-4 py-3 px-1">
        {tmp.map(({ renderer, data }: ContentWrapper, i: number) => {
          const Component = renderer as React.ComponentType<any>;
          return <Component key={i} {...data} />;
        })}
      </div>
    </div>
  )
}

      // <div className="absolute bottom-0 left-1/2 transform-[translateX(-50%)] rounded-full bg-red-300 border-1 border-black animate-bounce">
      //  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      //     <path
      //       fillRule="evenodd"
      //       clipRule="evenodd"
      //       d="M12 3C12.5523 3 13 3.44772 13 4V17.5858L18.2929 12.2929C18.6834 11.9024 19.3166 11.9024 19.7071 12.2929C20.0976 12.6834 20.0976 13.3166 19.7071 13.7071L12.7071 20.7071C12.3166 21.0976 11.6834 21.0976 11.2929 20.7071L4.29289 13.7071C3.90237 13.3166 3.90237 12.6834 4.29289 12.2929C4.68342 11.9024 5.31658 11.9024 5.70711 12.2929L11 17.5858V4C11 3.44772 11.4477 3 12 3Z"
      //       fill="#000000"
      //     />
      //   </svg>
      // </div>


function RenderStreamFull({ thumbnail, url, title, date }: StreamFull) {
  return (
    <Link href={url} target='_blank' className="flex bg-red-400 border-3 border-red-600 p-2 rounded-lg hover:bg-red-600 duration-100">
      <img src={thumbnail} className="h-32 rounded-lg" />
      <div className="p-1">
        <p className="font-bold">{title}</p>
        <p>{formatDate(date)}</p>
        <Countdown target={date} />
      </div>
    </Link>
  )
}

function RenderStreamMinimal({ title, date }: StreamMinimal) {
  return (
    <div className="flex bg-red-400 border-3 border-red-600 rounded-lg">
      <div className="p-1">
        <p className="font-bold">{title}</p>
        <p>{formatDate(date)}</p>
        <Countdown target={date} />
      </div>
    </div>
  )
}

function RenderVideo({ thumbnail, title, date }: Video) {
  return (
    <div className="flex bg-blue-400 border-3 border-blue-600 p-2 rounded-lg duration-100">
      <img src={thumbnail} className="h-32 rounded-lg" />
      <div className="p-1">
        <p className="font-bold">{title}</p>
        <p>{formatDate(date, false)}</p>
      </div>
    </div>
  )
}

function RenderEvent({ title, date, end }: Event) {
  return (
    <div className="flex justify-center bg-purple-400 border-3 border-purple-600 rounded-lg">
      <div className="flex flex-col items-center p-1">
        <p className="font-bold">{title}</p>
        <p>{formatDate(date)} - {formatDate(end)}</p>
        <Countdown target={date} />
      </div>
    </div>
  )
}

function formatDate(date: Date, long = true) {
  const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
  const pad = (n: number) => String(n).padStart(2, '0');

  return `${days[date.getDay()]} ${pad(date.getDate())} ${months[date.getMonth()]}` + (long ? `, ${pad(date.getHours())}:${pad(date.getMinutes())}` : '');
}


function Countdown({ target }: { target: Date }) {
  const [s, setS] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setS(Math.max(0, Math.floor((target.getTime() - Date.now()) / 1000)));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  let days = Math.floor(s / 86400);
  let hours = Math.floor(s / 3600) % 24;
  let minutes = Math.floor(s / 60) % 60;
  let seconds = s % 60;


  if (s <= 0)
    return (<p>Now !</p>)
  else 
    return <p>{
      (days > 0 ? `${days}d ` : '') +
      (hours > 0 ? `${hours}h ` : '') +
      (minutes > 0 ? `${minutes}m ` : '') +
      (seconds > 0 ? `${seconds}s ` : '')
    }</p>
}
