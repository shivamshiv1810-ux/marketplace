import {
  ClockIcon,
  EnvelopeIcon,
  PhoneIcon,
  FacebookIcon,
  LinkedInIcon,
  XTwitterIcon,
  YouTubeIcon,
  InstagramIcon,
} from "@/assets/icons/CommonIcons";
import { ReactElement } from "react";
import { Area, ServiceCategory } from "../auth/Register";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface CustomerServiceItem {
  text: string;
  href?: string;
  isLink?: boolean;
}

export interface SocialMediaItem {
  href: string;
}

export const homePageConstants = {
  satisfiedClientsCount: "16334",
  ratingCount: "5",
};

export const customerServiceIcons: ReactElement[] = [
  <ClockIcon />,
  <EnvelopeIcon />,
  <PhoneIcon />,
];

export const socialMediaIcons: ReactElement[] = [
  <FacebookIcon />,
  <LinkedInIcon />,
  <XTwitterIcon />,
  <YouTubeIcon />,
  <InstagramIcon />,
];

export const footerConstants = {
  columns: [
    {
      title: "OM OSS",
      links: [
        { label: "Kontakt", href: "#" },
        { label: "Presse", href: "#" },
        { label: "Karriere", href: "#" },
        { label: "Vår historie", href: "#" },
      ],
    },
    {
      title: "FOR PRIVATPERSON",
      links: [
        { label: "Aktuelt", href: "#" },
        { label: "Inspirasjon", href: "#" },
        { label: "Hjelpesenter", href: "#" },
        { label: "Referanser", href: "#" },
        { label: "Startguide", href: "#" },
      ],
    },
    {
      title: "FOR BEDRIFTER",
      links: [
        { label: "Registrer bedrift", href: "#" },
        { label: "Referanser", href: "#" },
        { label: "Aktuelt", href: "#" },
        { label: "Startguide", href: "#" },
        { label: "Fordeler", href: "#" },
      ],
    },
  ] as FooterColumn[],
  customerService: [
    {
      text: "9-16 på hverdager. Stengt i helger",
      isLink: false,
    },
    {
      text: "bedrift@gmail.com",
      href: "mailto:bedrift@gmail.com",
      isLink: true,
    },
    {
      text: "012 345 6789",
      href: "tel:0123456789",
      isLink: true,
    },
  ] as CustomerServiceItem[],
  legalLinks: [
    { label: "Personvernerklæring", href: "#" },
    { label: "Nettstedkart", href: "#" },
    { label: "Vilkår", href: "#" },
    { label: "Innstillinger for informasjonskapsler", href: "#" },
  ] as FooterLink[],
  socialMedia: [
    {
      href: "#",
    },
    {
      href: "#",
    },
    {
      href: "#",
    },
    {
      href: "#",
    },
    {
      href: "#",
    },
  ] as SocialMediaItem[],
  copyright: `© ${new Date().getFullYear()}. Alle rettigheter forbeholdt.`,
  logo: "LOGO",
  customerServiceTitle: "KUNDESERVICE",
};

export const serviceCategories: ServiceCategory[] = [
  { id: "plumber", label: "Plumber" },
  { id: "electrician", label: "Electrician" },
  { id: "carpenter", label: "Carpenter" },
  { id: "hvac", label: "HVAC" },
  { id: "landscaping", label: "Landscaping" },
  { id: "roofing", label: "Roofing" },
  { id: "flooring", label: "Flooring" },
  { id: "painter", label: "Painter" },
  { id: "handyman", label: "Handyman" },
  { id: "masonry", label: "Masonry" },
  { id: "tiling", label: "Tiling" },
  { id: "waterproofing", label: "Waterproofing" },
  { id: "glass_work", label: "Glass & Aluminum Work" },
  { id: "cleaning", label: "Cleaning Services" },
  { id: "pest_control", label: "Pest Control" },
  { id: "chimney_cleaning", label: "Chimney Cleaning" },
  { id: "cctv", label: "CCTV Installation" },
  { id: "security_systems", label: "Security Systems" },
  { id: "home_automation", label: "Home Automation" },
  { id: "fencing", label: "Fencing" },
  { id: "pool_services", label: "Pool Maintenance" },
  { id: "solar_installation", label: "Solar Installation" },
  { id: "moving", label: "Moving & Packing" },
  { id: "junk_removal", label: "Junk Removal" },
];

export const norwayAreas: Area[] = [
  { id: "oslo", label: "Oslo" },
  { id: "akershus", label: "Akershus" },
  { id: "innlandet", label: "Innlandet" },
  { id: "vestfold_telemark", label: "Vestfold og Telemark" },
  { id: "agder", label: "Agder" },
  { id: "rogaland", label: "Rogaland" },
  { id: "vestland", label: "Vestland" },
  { id: "more_romsdal", label: "Møre og Romsdal" },
  { id: "trondelag", label: "Trøndelag" },
  { id: "nordland", label: "Nordland" },
];
