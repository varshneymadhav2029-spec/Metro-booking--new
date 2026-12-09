import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Train, Ticket, Search, CheckCircle, CreditCard,
  ChevronRight, X, Clock, MapPin, Wind, Snowflake,
  Crown, Download, AlertCircle, Map, ShieldCheck,
  ArrowUpDown, Navigation, Sparkles, Compass, Users,
  Info, Calendar, Activity, Filter, Zap, ArrowRight, ArrowLeft,
  ChevronDown, ChevronUp, Wifi, Utensils, Gauge,
  Award, Layers, Radio, BellRing, Smartphone, WifiOff,
  QrCode, Sun, Share2, HardDrive, Copy, Check, UserCheck,
  MessageSquareWarning, Send, Mail, MessageSquare, KeyRound,
  Wallet, RefreshCw
} from 'lucide-react';

// --- 1. Embedded Dataset of 205 Real Indian Cities with Coordinates & Corridors ---
const INDIAN_CITIES = [
  { name: "New Delhi", state: "Delhi", region: "North", corridor: "Golden Quadrilateral", lat: 28.6139, lon: 77.2090 },
  { name: "Mumbai", state: "Maharashtra", region: "West", corridor: "Golden Quadrilateral", lat: 19.0760, lon: 72.8777 },
  { name: "Bengaluru", state: "Karnataka", region: "South", corridor: "North-South Corridor", lat: 12.9716, lon: 77.5946 },
  { name: "Chennai", state: "Tamil Nadu", region: "South", corridor: "Golden Quadrilateral", lat: 13.0827, lon: 80.2707 },
  { name: "Kolkata", state: "West Bengal", region: "East", corridor: "Golden Quadrilateral", lat: 22.5726, lon: 88.3639 },
  { name: "Hyderabad", state: "Telangana", region: "South", corridor: "North-South Corridor", lat: 17.3850, lon: 78.4867 },
  { name: "Pune", state: "Maharashtra", region: "West", corridor: "Golden Quadrilateral", lat: 18.5204, lon: 73.8567 },
  { name: "Ahmedabad", state: "Gujarat", region: "West", corridor: "Golden Quadrilateral", lat: 23.0225, lon: 72.5714 },
  { name: "Jaipur", state: "Rajasthan", region: "North", corridor: "Golden Quadrilateral", lat: 26.9124, lon: 75.7873 },
  { name: "Lucknow", state: "Uttar Pradesh", region: "North", corridor: "East-West Corridor", lat: 26.8467, lon: 80.9462 },
  { name: "Kanpur", state: "Uttar Pradesh", region: "North", corridor: "Golden Quadrilateral", lat: 26.4499, lon: 80.3319 },
  { name: "Nagpur", state: "Maharashtra", region: "Central", corridor: "North-South Corridor", lat: 21.1458, lon: 79.0882 },
  { name: "Indore", state: "Madhya Pradesh", region: "Central", corridor: "Central High-Speed", lat: 22.7196, lon: 75.8577 },
  { name: "Thane", state: "Maharashtra", region: "West", corridor: "Coastal Express", lat: 19.2183, lon: 72.9781 },
  { name: "Bhopal", state: "Madhya Pradesh", region: "Central", corridor: "North-South Corridor", lat: 23.2599, lon: 77.4126 },
  { name: "Visakhapatnam", state: "Andhra Pradesh", region: "South", corridor: "Coastal Express", lat: 17.6868, lon: 83.2185 },
  { name: "Patna", state: "Bihar", region: "East", corridor: "East-West Corridor", lat: 25.5941, lon: 85.1376 },
  { name: "Vadodara", state: "Gujarat", region: "West", corridor: "Golden Quadrilateral", lat: 22.3072, lon: 73.1812 },
  { name: "Ghaziabad", state: "Uttar Pradesh", region: "North", corridor: "NCR RapidX", lat: 28.6692, lon: 77.4538 },
  { name: "Ludhiana", state: "Punjab", region: "North", corridor: "North-South Corridor", lat: 30.9010, lon: 75.8573 },
  { name: "Agra", state: "Uttar Pradesh", region: "North", corridor: "Golden Quadrilateral", lat: 27.1767, lon: 78.0081 },
  { name: "Nashik", state: "Maharashtra", region: "West", corridor: "Western Express", lat: 19.9975, lon: 73.7898 },
  { name: "Faridabad", state: "Haryana", region: "North", corridor: "NCR RapidX", lat: 28.4089, lon: 77.3178 },
  { name: "Meerut", state: "Uttar Pradesh", region: "North", corridor: "NCR RapidX", lat: 28.9845, lon: 77.7064 },
  { name: "Rajkot", state: "Gujarat", region: "West", corridor: "East-West Corridor", lat: 22.3039, lon: 70.8022 },
  { name: "Varanasi", state: "Uttar Pradesh", region: "North", corridor: "Golden Quadrilateral", lat: 25.3176, lon: 82.9739 },
  { name: "Srinagar", state: "Jammu & Kashmir", region: "North", corridor: "North-South Corridor", lat: 34.0837, lon: 74.7973 },
  { name: "Aurangabad", state: "Maharashtra", region: "West", corridor: "Deccan Express", lat: 19.8762, lon: 75.3433 },
  { name: "Dhanbad", state: "Jharkhand", region: "East", corridor: "Golden Quadrilateral", lat: 23.7957, lon: 86.4304 },
  { name: "Amritsar", state: "Punjab", region: "North", corridor: "Northern Express", lat: 31.6340, lon: 74.8723 },
  { name: "Navi Mumbai", state: "Maharashtra", region: "West", corridor: "Coastal Express", lat: 19.0330, lon: 73.0297 },
  { name: "Prayagraj", state: "Uttar Pradesh", region: "North", corridor: "Golden Quadrilateral", lat: 25.4358, lon: 81.8463 },
  { name: "Ranchi", state: "Jharkhand", region: "East", corridor: "Eastern Express", lat: 23.3441, lon: 85.3096 },
  { name: "Howrah", state: "West Bengal", region: "East", corridor: "Golden Quadrilateral", lat: 22.5958, lon: 88.2636 },
  { name: "Coimbatore", state: "Tamil Nadu", region: "South", corridor: "Southern Express", lat: 11.0168, lon: 76.9558 },
  { name: "Jabalpur", state: "Madhya Pradesh", region: "Central", corridor: "Central High-Speed", lat: 23.1815, lon: 79.9864 },
  { name: "Gwalior", state: "Madhya Pradesh", region: "Central", corridor: "North-South Corridor", lat: 26.2183, lon: 78.1828 },
  { name: "Vijayawada", state: "Andhra Pradesh", region: "South", corridor: "Golden Quadrilateral", lat: 16.5062, lon: 80.6480 },
  { name: "Jodhpur", state: "Rajasthan", region: "North", corridor: "Desert Express", lat: 26.2389, lon: 73.0243 },
  { name: "Madurai", state: "Tamil Nadu", region: "South", corridor: "North-South Corridor", lat: 9.9252, lon: 78.1198 },
  { name: "Raipur", state: "Chhattisgarh", region: "Central", corridor: "Central High-Speed", lat: 21.2514, lon: 81.6296 },
  { name: "Kota", state: "Rajasthan", region: "North", corridor: "Western Express", lat: 25.2138, lon: 75.8648 },
  { name: "Chandigarh", state: "Chandigarh", region: "North", corridor: "Northern Express", lat: 30.7333, lon: 76.7794 },
  { name: "Guwahati", state: "Assam", region: "Northeast", corridor: "East-West Corridor", lat: 26.1445, lon: 91.7362 },
  { name: "Solapur", state: "Maharashtra", region: "West", corridor: "Deccan Express", lat: 17.6599, lon: 75.9064 },
  { name: "Hubballi-Dharwad", state: "Karnataka", region: "South", corridor: "Golden Quadrilateral", lat: 15.3647, lon: 75.1240 },
  { name: "Mysuru", state: "Karnataka", region: "South", corridor: "Southern Express", lat: 12.2958, lon: 76.6394 },
  { name: "Tiruchirappalli", state: "Tamil Nadu", region: "South", corridor: "Southern Express", lat: 10.7905, lon: 78.7047 },
  { name: "Bareilly", state: "Uttar Pradesh", region: "North", corridor: "Northern Express", lat: 28.3670, lon: 79.4304 },
  { name: "Aligarh", state: "Uttar Pradesh", region: "North", corridor: "Golden Quadrilateral", lat: 27.8974, lon: 78.0880 },
  { name: "Tiruppur", state: "Tamil Nadu", region: "South", corridor: "Southern Express", lat: 11.1085, lon: 77.3411 },
  { name: "Moradabad", state: "Uttar Pradesh", region: "North", corridor: "Northern Express", lat: 28.8386, lon: 78.7733 },
  { name: "Jalandhar", state: "Punjab", region: "North", corridor: "North-South Corridor", lat: 31.3260, lon: 75.5762 },
  { name: "Bhubaneswar", state: "Odisha", region: "East", corridor: "Golden Quadrilateral", lat: 20.2961, lon: 85.8245 },
  { name: "Salem", state: "Tamil Nadu", region: "South", corridor: "North-South Corridor", lat: 11.6643, lon: 78.1460 },
  { name: "Warangal", state: "Telangana", region: "South", corridor: "Deccan Express", lat: 17.9689, lon: 79.5941 },
  { name: "Guntur", state: "Andhra Pradesh", region: "South", corridor: "Golden Quadrilateral", lat: 16.3067, lon: 80.4365 },
  { name: "Bhiwandi", state: "Maharashtra", region: "West", corridor: "Western Express", lat: 19.2813, lon: 73.0483 },
  { name: "Saharanpur", state: "Uttar Pradesh", region: "North", corridor: "Northern Express", lat: 29.9680, lon: 77.5552 },
  { name: "Gorakhpur", state: "Uttar Pradesh", region: "North", corridor: "East-West Corridor", lat: 26.7606, lon: 83.3732 },
  { name: "Bikaner", state: "Rajasthan", region: "North", corridor: "Desert Express", lat: 28.0229, lon: 73.3119 },
  { name: "Amravati", state: "Maharashtra", region: "West", corridor: "Central High-Speed", lat: 20.9320, lon: 77.7523 },
  { name: "Noida", state: "Uttar Pradesh", region: "North", corridor: "NCR RapidX", lat: 28.5355, lon: 77.3910 },
  { name: "Jamshedpur", state: "Jharkhand", region: "East", corridor: "Eastern Express", lat: 22.8046, lon: 86.2029 },
  { name: "Bhilai", state: "Chhattisgarh", region: "Central", corridor: "Central High-Speed", lat: 21.1938, lon: 81.3509 },
  { name: "Cuttack", state: "Odisha", region: "East", corridor: "Golden Quadrilateral", lat: 20.4625, lon: 85.8830 },
  { name: "Firozabad", state: "Uttar Pradesh", region: "North", corridor: "Golden Quadrilateral", lat: 27.1591, lon: 78.3957 },
  { name: "Kochi", state: "Kerala", region: "South", corridor: "Coastal Express", lat: 9.9312, lon: 76.2673 },
  { name: "Nellore", state: "Andhra Pradesh", region: "South", corridor: "Golden Quadrilateral", lat: 14.4426, lon: 79.9865 },
  { name: "Bhavnagar", state: "Gujarat", region: "West", corridor: "Coastal Express", lat: 21.7645, lon: 72.1519 },
  { name: "Dehradun", state: "Uttarakhand", region: "North", corridor: "Himalayan Link", lat: 30.3165, lon: 78.0322 },
  { name: "Durgapur", state: "West Bengal", region: "East", corridor: "Golden Quadrilateral", lat: 23.5204, lon: 87.3119 },
  { name: "Asansol", state: "West Bengal", region: "East", corridor: "Golden Quadrilateral", lat: 23.6739, lon: 86.9524 },
  { name: "Rourkela", state: "Odisha", region: "East", corridor: "Eastern Express", lat: 22.2604, lon: 84.8536 },
  { name: "Nanded", state: "Maharashtra", region: "West", corridor: "Deccan Express", lat: 19.1383, lon: 77.3210 },
  { name: "Kolhapur", state: "Maharashtra", region: "West", corridor: "Golden Quadrilateral", lat: 16.7050, lon: 74.2433 },
  { name: "Ajmer", state: "Rajasthan", region: "North", corridor: "Golden Quadrilateral", lat: 26.4499, lon: 74.6399 },
  { name: "Akola", state: "Maharashtra", region: "West", corridor: "Central High-Speed", lat: 20.7002, lon: 77.0082 },
  { name: "Gulbarga", state: "Karnataka", region: "South", corridor: "Deccan Express", lat: 17.3297, lon: 76.8343 },
  { name: "Jamnagar", state: "Gujarat", region: "West", corridor: "Coastal Express", lat: 22.4707, lon: 70.0577 },
  { name: "Ujjain", state: "Madhya Pradesh", region: "Central", corridor: "Central High-Speed", lat: 23.1765, lon: 75.7885 },
  { name: "Loni", state: "Uttar Pradesh", region: "North", corridor: "NCR RapidX", lat: 28.7515, lon: 77.2885 },
  { name: "Siliguri", state: "West Bengal", region: "East", corridor: "East-West Corridor", lat: 26.7271, lon: 88.3953 },
  { name: "Jhansi", state: "Uttar Pradesh", region: "North", corridor: "North-South Corridor", lat: 25.4484, lon: 78.5685 },
  { name: "Ulhasnagar", state: "Maharashtra", region: "West", corridor: "Western Express", lat: 19.2215, lon: 73.1645 },
  { name: "Jammu", state: "Jammu & Kashmir", region: "North", corridor: "North-South Corridor", lat: 32.7266, lon: 74.8570 },
  { name: "Sangli", state: "Maharashtra", region: "West", corridor: "Western Express", lat: 16.8524, lon: 74.5815 },
  { name: "Mangaluru", state: "Karnataka", region: "South", corridor: "Coastal Express", lat: 12.9141, lon: 74.8560 },
  { name: "Erode", state: "Tamil Nadu", region: "South", corridor: "Southern Express", lat: 11.3410, lon: 77.7172 },
  { name: "Belagavi", state: "Karnataka", region: "South", corridor: "Golden Quadrilateral", lat: 15.8497, lon: 74.4977 },
  { name: "Ambattur", state: "Tamil Nadu", region: "South", corridor: "Golden Quadrilateral", lat: 13.1143, lon: 80.1548 },
  { name: "Tirunelveli", state: "Tamil Nadu", region: "South", corridor: "North-South Corridor", lat: 8.7139, lon: 77.7567 },
  { name: "Malegaon", state: "Maharashtra", region: "West", corridor: "Western Express", lat: 20.5579, lon: 74.5287 },
  { name: "Gaya", state: "Bihar", region: "East", corridor: "Golden Quadrilateral", lat: 24.7914, lon: 85.0002 },
  { name: "Jalgaon", state: "Maharashtra", region: "West", corridor: "Central High-Speed", lat: 21.0077, lon: 75.5626 },
  { name: "Udaipur", state: "Rajasthan", region: "North", corridor: "Golden Quadrilateral", lat: 24.5854, lon: 73.7125 },
  { name: "Maheshtala", state: "West Bengal", region: "East", corridor: "Eastern Express", lat: 22.5086, lon: 88.2532 },
  { name: "Davanagere", state: "Karnataka", region: "South", corridor: "Golden Quadrilateral", lat: 14.4644, lon: 75.9218 },
  { name: "Kozhikode", state: "Kerala", region: "South", corridor: "Coastal Express", lat: 11.2588, lon: 75.7804 },
  { name: "Kurnool", state: "Andhra Pradesh", region: "South", corridor: "North-South Corridor", lat: 15.8281, lon: 78.0373 },
  { name: "Rajpur Sonarpur", state: "West Bengal", region: "East", corridor: "Eastern Express", lat: 22.4491, lon: 88.3915 },
  { name: "Bokaro", state: "Jharkhand", region: "East", corridor: "Eastern Express", lat: 23.6693, lon: 86.1511 },
  { name: "South Dumdum", state: "West Bengal", region: "East", corridor: "Eastern Express", lat: 22.6100, lon: 88.4000 },
  { name: "Bellary", state: "Karnataka", region: "South", corridor: "Deccan Express", lat: 15.1394, lon: 76.9214 },
  { name: "Patiala", state: "Punjab", region: "North", corridor: "Northern Express", lat: 30.3398, lon: 76.3869 },
  { name: "Gopalpur", state: "Odisha", region: "East", corridor: "Coastal Express", lat: 19.2647, lon: 84.8620 },
  { name: "Agartala", state: "Tripura", region: "Northeast", corridor: "Northeast Frontier", lat: 23.8315, lon: 91.2868 },
  { name: "Bhagalpur", state: "Bihar", region: "East", corridor: "Eastern Express", lat: 25.2425, lon: 86.9842 },
  { name: "Muzaffarnagar", state: "Uttar Pradesh", region: "North", corridor: "Northern Express", lat: 29.4727, lon: 77.7085 },
  { name: "Bhatpara", state: "West Bengal", region: "East", corridor: "Eastern Express", lat: 22.8664, lon: 88.4011 },
  { name: "Panihati", state: "West Bengal", region: "East", corridor: "Eastern Express", lat: 22.6941, lon: 88.3745 },
  { name: "Latur", state: "Maharashtra", region: "West", corridor: "Deccan Express", lat: 18.4088, lon: 76.5604 },
  { name: "Dhule", state: "Maharashtra", region: "West", corridor: "Western Express", lat: 20.9042, lon: 74.7749 },
  { name: "Rohtak", state: "Haryana", region: "North", corridor: "NCR RapidX", lat: 28.8955, lon: 76.6066 },
  { name: "Korba", state: "Chhattisgarh", region: "Central", corridor: "Central High-Speed", lat: 22.3595, lon: 82.7501 },
  { name: "Bhilwara", state: "Rajasthan", region: "North", corridor: "Western Express", lat: 25.3407, lon: 74.6313 },
  { name: "Brahmapur", state: "Odisha", region: "East", corridor: "Golden Quadrilateral", lat: 19.3150, lon: 84.7941 },
  { name: "Muzaffarpur", state: "Bihar", region: "East", corridor: "East-West Corridor", lat: 26.1197, lon: 85.3910 },
  { name: "Ahmednagar", state: "Maharashtra", region: "West", corridor: "Deccan Express", lat: 19.0948, lon: 74.7480 },
  { name: "Mathura", state: "Uttar Pradesh", region: "North", corridor: "Golden Quadrilateral", lat: 27.4924, lon: 77.6737 },
  { name: "Kollam", state: "Kerala", region: "South", corridor: "Coastal Express", lat: 8.8932, lon: 76.6141 },
  { name: "Avadi", state: "Tamil Nadu", region: "South", corridor: "Golden Quadrilateral", lat: 13.1067, lon: 80.0970 },
  { name: "Kadapa", state: "Andhra Pradesh", region: "South", corridor: "Southern Express", lat: 14.4673, lon: 78.8242 },
  { name: "Kamarhati", state: "West Bengal", region: "East", corridor: "Eastern Express", lat: 22.6711, lon: 88.3747 },
  { name: "Sambalpur", state: "Odisha", region: "East", corridor: "Eastern Express", lat: 21.4669, lon: 83.9812 },
  { name: "Bilaspur", state: "Chhattisgarh", region: "Central", corridor: "Central High-Speed", lat: 22.0797, lon: 82.1409 },
  { name: "Shahjahanpur", state: "Uttar Pradesh", region: "North", corridor: "Northern Express", lat: 27.8837, lon: 79.9122 },
  { name: "Satara", state: "Maharashtra", region: "West", corridor: "Golden Quadrilateral", lat: 17.6805, lon: 74.0183 },
  { name: "Bijapur", state: "Karnataka", region: "South", corridor: "Deccan Express", lat: 16.8302, lon: 75.7100 },
  { name: "Rampur", state: "Uttar Pradesh", region: "North", corridor: "Northern Express", lat: 28.7983, lon: 79.0220 },
  { name: "Shivamogga", state: "Karnataka", region: "South", corridor: "Southern Express", lat: 13.9299, lon: 75.5681 },
  { name: "Chandrapur", state: "Maharashtra", region: "West", corridor: "North-South Corridor", lat: 19.9615, lon: 79.2961 },
  { name: "Junagadh", state: "Gujarat", region: "West", corridor: "Coastal Express", lat: 21.5222, lon: 70.4579 },
  { name: "Thrissur", state: "Kerala", region: "South", corridor: "Coastal Express", lat: 10.5276, lon: 76.2144 },
  { name: "Alwar", state: "Rajasthan", region: "North", corridor: "NCR RapidX", lat: 27.5530, lon: 76.6346 },
  { name: "Bardhaman", state: "West Bengal", region: "East", corridor: "Golden Quadrilateral", lat: 23.2324, lon: 87.8615 },
  { name: "Kulti", state: "West Bengal", region: "East", corridor: "Golden Quadrilateral", lat: 23.7333, lon: 86.8500 },
  { name: "Kakinada", state: "Andhra Pradesh", region: "South", corridor: "Coastal Express", lat: 16.9891, lon: 82.2475 },
  { name: "Nizamabad", state: "Telangana", region: "South", corridor: "North-South Corridor", lat: 18.6725, lon: 78.0941 },
  { name: "Parbhani", state: "Maharashtra", region: "West", corridor: "Deccan Express", lat: 19.2608, lon: 76.7748 },
  { name: "Tumakuru", state: "Karnataka", region: "South", corridor: "Golden Quadrilateral", lat: 13.3392, lon: 77.1140 },
  { name: "Khammam", state: "Telangana", region: "South", corridor: "Deccan Express", lat: 17.2473, lon: 80.1514 },
  { name: "Ozhukarai", state: "Puducherry", region: "South", corridor: "Coastal Express", lat: 11.9480, lon: 79.7712 },
  { name: "Bihar Sharif", state: "Bihar", region: "East", corridor: "Eastern Express", lat: 25.1982, lon: 85.5149 },
  { name: "Panipat", state: "Haryana", region: "North", corridor: "North-South Corridor", lat: 29.3909, lon: 76.9635 },
  { name: "Darbhanga", state: "Bihar", region: "East", corridor: "East-West Corridor", lat: 26.1542, lon: 85.8918 },
  { name: "Bally", state: "West Bengal", region: "East", corridor: "Eastern Express", lat: 22.6500, lon: 88.3400 },
  { name: "Aizawl", state: "Mizoram", region: "Northeast", corridor: "Northeast Frontier", lat: 23.7271, lon: 92.7176 },
  { name: "Dewas", state: "Madhya Pradesh", region: "Central", corridor: "Central High-Speed", lat: 22.9676, lon: 76.0534 },
  { name: "Ichalkaranji", state: "Maharashtra", region: "West", corridor: "Western Express", lat: 16.6912, lon: 74.4605 },
  { name: "Karnal", state: "Haryana", region: "North", corridor: "North-South Corridor", lat: 29.6857, lon: 76.9905 },
  { name: "Bathinda", state: "Punjab", region: "North", corridor: "Northern Express", lat: 30.2110, lon: 74.9455 },
  { name: "Jalna", state: "Maharashtra", region: "West", corridor: "Deccan Express", lat: 19.8347, lon: 75.8816 },
  { name: "Eluru", state: "Andhra Pradesh", region: "South", corridor: "Golden Quadrilateral", lat: 16.7107, lon: 81.0952 },
  { name: "Barasat", state: "West Bengal", region: "East", corridor: "Eastern Express", lat: 22.7248, lon: 88.4789 },
  { name: "Purnia", state: "Bihar", region: "East", corridor: "East-West Corridor", lat: 25.7771, lon: 87.4753 },
  { name: "Satna", state: "Madhya Pradesh", region: "Central", corridor: "Central High-Speed", lat: 24.6005, lon: 80.8322 },
  { name: "Mau", state: "Uttar Pradesh", region: "North", corridor: "Eastern Express", lat: 25.9417, lon: 83.5611 },
  { name: "Sonipat", state: "Haryana", region: "North", corridor: "NCR RapidX", lat: 28.9931, lon: 77.0151 },
  { name: "Farrukhabad", state: "Uttar Pradesh", region: "North", corridor: "Northern Express", lat: 27.3906, lon: 79.5800 },
  { name: "Sagar", state: "Madhya Pradesh", region: "Central", corridor: "North-South Corridor", lat: 23.8388, lon: 78.7378 },
  { name: "Durg", state: "Chhattisgarh", region: "Central", corridor: "Central High-Speed", lat: 21.1904, lon: 81.2849 },
  { name: "Imphal", state: "Manipur", region: "Northeast", corridor: "Northeast Frontier", lat: 24.8170, lon: 93.9368 },
  { name: "Ratlam", state: "Madhya Pradesh", region: "Central", corridor: "Western Express", lat: 23.3315, lon: 75.0367 },
  { name: "Hapur", state: "Uttar Pradesh", region: "North", corridor: "NCR RapidX", lat: 28.7306, lon: 77.7759 },
  { name: "Arrah", state: "Bihar", region: "East", corridor: "Eastern Express", lat: 25.5541, lon: 84.6665 },
  { name: "Anantapur", state: "Andhra Pradesh", region: "South", corridor: "North-South Corridor", lat: 14.6819, lon: 77.6006 },
  { name: "Karimnagar", state: "Telangana", region: "South", corridor: "Deccan Express", lat: 18.4386, lon: 79.1288 },
  { name: "Etawah", state: "Uttar Pradesh", region: "North", corridor: "Golden Quadrilateral", lat: 26.7855, lon: 79.0215 },
  { name: "Ambernath", state: "Maharashtra", region: "West", corridor: "Western Express", lat: 19.1825, lon: 73.1926 },
  { name: "Bharatpur", state: "Rajasthan", region: "North", corridor: "Golden Quadrilateral", lat: 27.2152, lon: 77.5030 },
  { name: "Begusarai", state: "Bihar", region: "East", corridor: "Eastern Express", lat: 25.4182, lon: 86.1272 },
  { name: "Gandhidham", state: "Gujarat", region: "West", corridor: "Coastal Express", lat: 23.0753, lon: 70.1337 },
  { name: "Puducherry", state: "Puducherry", region: "South", corridor: "Coastal Express", lat: 11.9416, lon: 79.8083 },
  { name: "Sikar", state: "Rajasthan", region: "North", corridor: "Desert Express", lat: 27.6094, lon: 75.1398 },
  { name: "Thoothukudi", state: "Tamil Nadu", region: "South", corridor: "Coastal Express", lat: 8.7642, lon: 78.1348 },
  { name: "Rewa", state: "Madhya Pradesh", region: "Central", corridor: "Central High-Speed", lat: 24.5362, lon: 81.3037 },
  { name: "Mirzapur", state: "Uttar Pradesh", region: "North", corridor: "Golden Quadrilateral", lat: 25.1337, lon: 82.5644 },
  { name: "Raichur", state: "Karnataka", region: "South", corridor: "Deccan Express", lat: 16.2076, lon: 77.3463 },
  { name: "Pali", state: "Rajasthan", region: "North", corridor: "Desert Express", lat: 25.7711, lon: 73.3234 },
  { name: "Ramagundam", state: "Telangana", region: "South", corridor: "Deccan Express", lat: 18.7519, lon: 79.5134 },
  { name: "Haridwar", state: "Uttarakhand", region: "North", corridor: "Himalayan Link", lat: 29.9457, lon: 78.1642 },
  { name: "Vijayanagaram", state: "Andhra Pradesh", region: "South", corridor: "Golden Quadrilateral", lat: 18.1067, lon: 83.3956 },
  { name: "Katihar", state: "Bihar", region: "East", corridor: "East-West Corridor", lat: 25.5520, lon: 87.5719 },
  { name: "Nagercoil", state: "Tamil Nadu", region: "South", corridor: "North-South Corridor", lat: 8.1833, lon: 77.4119 },
  { name: "Sri Ganganagar", state: "Rajasthan", region: "North", corridor: "Desert Express", lat: 29.9038, lon: 73.8772 },
  { name: "Thanjavur", state: "Tamil Nadu", region: "South", corridor: "Southern Express", lat: 10.7870, lon: 79.1378 },
  { name: "Bulandshahr", state: "Uttar Pradesh", region: "North", corridor: "NCR RapidX", lat: 28.4070, lon: 77.8498 },
  { name: "Singrauli", state: "Madhya Pradesh", region: "Central", corridor: "Central High-Speed", lat: 24.1992, lon: 82.6645 },
  { name: "Nadiad", state: "Gujarat", region: "West", corridor: "Golden Quadrilateral", lat: 22.6916, lon: 72.8634 },
  { name: "Secunderabad", state: "Telangana", region: "South", corridor: "North-South Corridor", lat: 17.4399, lon: 78.4983 },
  { name: "Yamunanagar", state: "Haryana", region: "North", corridor: "Northern Express", lat: 30.1290, lon: 77.2674 },
  { name: "Bidar", state: "Karnataka", region: "South", corridor: "Deccan Express", lat: 17.9104, lon: 77.5199 },
  { name: "Munger", state: "Bihar", region: "East", corridor: "Eastern Express", lat: 25.3708, lon: 86.4734 },
  { name: "Panchkula", state: "Haryana", region: "North", corridor: "Northern Express", lat: 30.6942, lon: 76.8606 },
  { name: "Burhanpur", state: "Madhya Pradesh", region: "Central", corridor: "Central High-Speed", lat: 21.3104, lon: 76.2301 },
  { name: "Kharagpur", state: "West Bengal", region: "East", corridor: "Golden Quadrilateral", lat: 22.3460, lon: 87.2320 },
  { name: "Dindigul", state: "Tamil Nadu", region: "South", corridor: "North-South Corridor", lat: 10.3624, lon: 77.9695 },
  { name: "Gandhinagar", state: "Gujarat", region: "West", corridor: "Golden Quadrilateral", lat: 23.2156, lon: 72.6369 },
  { name: "Hospet", state: "Karnataka", region: "South", corridor: "Deccan Express", lat: 15.2689, lon: 76.3909 },
  { name: "Malda", state: "West Bengal", region: "East", corridor: "Eastern Express", lat: 25.0108, lon: 88.1411 },
  { name: "Ongole", state: "Andhra Pradesh", region: "South", corridor: "Golden Quadrilateral", lat: 15.5057, lon: 80.0499 },
  { name: "Deoghar", state: "Jharkhand", region: "East", corridor: "Eastern Express", lat: 24.4852, lon: 86.6948 },
  { name: "Chapra", state: "Bihar", region: "East", corridor: "Eastern Express", lat: 25.7811, lon: 84.7543 },
  { name: "Haldia", state: "West Bengal", region: "East", corridor: "Coastal Express", lat: 22.0627, lon: 88.0833 },
  { name: "Khandwa", state: "Madhya Pradesh", region: "Central", corridor: "Central High-Speed", lat: 21.8314, lon: 76.3498 },
  { name: "Nandyal", state: "Andhra Pradesh", region: "South", corridor: "Southern Express", lat: 15.4777, lon: 78.4873 },
  { name: "Morena", state: "Madhya Pradesh", region: "Central", corridor: "North-South Corridor", lat: 26.4947, lon: 77.9940 },
  { name: "Amroha", state: "Uttar Pradesh", region: "North", corridor: "Northern Express", lat: 28.9044, lon: 78.4673 },
  { name: "Anand", state: "Gujarat", region: "West", corridor: "Golden Quadrilateral", lat: 22.5645, lon: 72.9289 },
  { name: "Bhind", state: "Madhya Pradesh", region: "Central", corridor: "Central High-Speed", lat: 26.5645, lon: 78.7873 },
  { name: "Bhiwani", state: "Haryana", region: "North", corridor: "NCR RapidX", lat: 28.7975, lon: 76.1322 },
  { name: "Berhampore", state: "West Bengal", region: "East", corridor: "Eastern Express", lat: 24.1047, lon: 88.2512 },
  { name: "Ambala", state: "Haryana", region: "North", corridor: "North-South Corridor", lat: 30.3782, lon: 76.7767 },
  { name: "Morbi", state: "Gujarat", region: "West", corridor: "East-West Corridor", lat: 22.8120, lon: 70.8236 },
  { name: "Fatehpur", state: "Uttar Pradesh", region: "North", corridor: "Golden Quadrilateral", lat: 25.9210, lon: 80.8000 },
  { name: "Raebareli", state: "Uttar Pradesh", region: "North", corridor: "Northern Express", lat: 26.2345, lon: 81.2409 },
  { name: "Chittoor", state: "Andhra Pradesh", region: "South", corridor: "Southern Express", lat: 13.2172, lon: 79.1003 },
  { name: "Bhusawal", state: "Maharashtra", region: "West", corridor: "Central High-Speed", lat: 21.0418, lon: 75.7878 },
  { name: "Orai", state: "Uttar Pradesh", region: "North", corridor: "North-South Corridor", lat: 25.9898, lon: 79.4500 },
  { name: "Bahraich", state: "Uttar Pradesh", region: "North", corridor: "Northern Express", lat: 27.5706, lon: 81.5977 },
  { name: "Vellore", state: "Tamil Nadu", region: "South", corridor: "Golden Quadrilateral", lat: 12.9165, lon: 79.1325 },
  { name: "Mehsana", state: "Gujarat", region: "West", corridor: "Western Express", lat: 23.5880, lon: 72.3693 },
  { name: "Raiganj", state: "West Bengal", region: "East", corridor: "Eastern Express", lat: 25.6329, lon: 88.1319 },
  { name: "Sirsa", state: "Haryana", region: "North", corridor: "Desert Express", lat: 29.5321, lon: 75.0318 },
  { name: "Danapur", state: "Bihar", region: "East", corridor: "Eastern Express", lat: 25.6366, lon: 85.0462 },
  { name: "Serampore", state: "West Bengal", region: "East", corridor: "Eastern Express", lat: 22.7520, lon: 88.3420 },
  { name: "Guna", state: "Madhya Pradesh", region: "Central", corridor: "Central High-Speed", lat: 24.6324, lon: 77.3002 },
  { name: "Jaunpur", state: "Uttar Pradesh", region: "North", corridor: "Eastern Express", lat: 25.7464, lon: 82.6837 },
  { name: "Panvel", state: "Maharashtra", region: "West", corridor: "Coastal Express", lat: 18.9894, lon: 73.1175 },
  { name: "Shivpuri", state: "Madhya Pradesh", region: "Central", corridor: "North-South Corridor", lat: 25.4235, lon: 77.6611 },
  { name: "Surendranagar", state: "Gujarat", region: "West", corridor: "East-West Corridor", lat: 22.7284, lon: 71.6370 },
  { name: "Unnao", state: "Uttar Pradesh", region: "North", corridor: "Northern Express", lat: 26.5393, lon: 80.4878 },
  { name: "Alappuzha", state: "Kerala", region: "South", corridor: "Coastal Express", lat: 9.4981, lon: 76.3388 },
  { name: "Kottayam", state: "Kerala", region: "South", corridor: "Southern Express", lat: 9.5916, lon: 76.5222 },
  { name: "Machilipatnam", state: "Andhra Pradesh", region: "South", corridor: "Coastal Express", lat: 16.1809, lon: 81.1303 },
  { name: "Shimla", state: "Himachal Pradesh", region: "North", corridor: "Himalayan Link", lat: 31.1048, lon: 77.1734 },
  { name: "Adoni", state: "Andhra Pradesh", region: "South", corridor: "Deccan Express", lat: 15.6322, lon: 77.2728 },
  { name: "Udupi", state: "Karnataka", region: "South", corridor: "Coastal Express", lat: 13.3409, lon: 74.7421 },
  { name: "Katni", state: "Madhya Pradesh", region: "Central", corridor: "Central High-Speed", lat: 23.8343, lon: 80.3894 },
  { name: "Proddatur", state: "Andhra Pradesh", region: "South", corridor: "Southern Express", lat: 14.7502, lon: 78.5481 },
  { name: "Mahbubnagar", state: "Telangana", region: "South", corridor: "North-South Corridor", lat: 16.7488, lon: 78.0035 },
  { name: "Saharsa", state: "Bihar", region: "East", corridor: "Eastern Express", lat: 25.8835, lon: 86.6006 },
  { name: "Dibrugarh", state: "Assam", region: "Northeast", corridor: "Northeast Frontier", lat: 27.4728, lon: 94.9120 },
  { name: "Jorhat", state: "Assam", region: "Northeast", corridor: "Northeast Frontier", lat: 26.7509, lon: 94.2037 },
  { name: "Hazaribagh", state: "Jharkhand", region: "East", corridor: "Eastern Express", lat: 23.9925, lon: 85.3637 },
  { name: "Hindupur", state: "Andhra Pradesh", region: "South", corridor: "North-South Corridor", lat: 13.8223, lon: 77.4926 },
  { name: "Nagaon", state: "Assam", region: "Northeast", corridor: "Northeast Frontier", lat: 26.3464, lon: 92.6840 },
  { name: "Sasaram", state: "Bihar", region: "East", corridor: "Golden Quadrilateral", lat: 24.9490, lon: 84.0314 },
  { name: "Hajipur", state: "Bihar", region: "East", corridor: "Eastern Express", lat: 25.6858, lon: 85.2146 },
  { name: "Port Blair", state: "Andaman & Nicobar", region: "South", corridor: "Island Sea-Link", lat: 11.6234, lon: 92.7265 },
  { name: "Gangtok", state: "Sikkim", region: "Northeast", corridor: "Himalayan Link", lat: 27.3314, lon: 88.6138 },
  { name: "Kohima", state: "Nagaland", region: "Northeast", corridor: "Northeast Frontier", lat: 25.6751, lon: 94.1086 },
  { name: "Itanagar", state: "Arunachal Pradesh", region: "Northeast", corridor: "Northeast Frontier", lat: 27.0844, lon: 93.6053 },
  { name: "Shillong", state: "Meghalaya", region: "Northeast", corridor: "Northeast Frontier", lat: 25.5788, lon: 91.8933 },
  { name: "Panaji", state: "Goa", region: "West", corridor: "Coastal Express", lat: 15.4909, lon: 73.8278 },
  { name: "Leh", state: "Ladakh", region: "North", corridor: "Himalayan Link", lat: 34.1526, lon: 77.5771 },
  { name: "Rishikesh", state: "Uttarakhand", region: "North", corridor: "Himalayan Link", lat: 30.0869, lon: 78.2676 },
  { name: "Ayodhya", state: "Uttar Pradesh", region: "North", corridor: "East-West Corridor", lat: 26.7922, lon: 82.1998 },
  { name: "Tirupati", state: "Andhra Pradesh", region: "South", corridor: "Southern Express", lat: 13.6288, lon: 79.4192 },
  { name: "Bodh Gaya", state: "Bihar", region: "East", corridor: "Eastern Express", lat: 24.6961, lon: 84.9870 },
  { name: "Mount Abu", state: "Rajasthan", region: "North", corridor: "Western Express", lat: 24.5926, lon: 72.7156 },
  { name: "Darjeeling", state: "West Bengal", region: "East", corridor: "Himalayan Link", lat: 27.0410, lon: 88.2663 },
  { name: "Manali", state: "Himachal Pradesh", region: "North", corridor: "Himalayan Link", lat: 32.2432, lon: 77.1892 },
  { name: "Kanyakumari", state: "Tamil Nadu", region: "South", corridor: "North-South Corridor", lat: 8.0883, lon: 77.5385 }
];

const POPULAR_ROUTES = [
  { from: "New Delhi", to: "Mumbai", tag: "Rajdhani High-Speed" },
  { from: "Bengaluru", to: "Chennai", tag: "Vande Metro" },
  { from: "Mumbai", to: "Ahmedabad", tag: "Bullet Corridor" },
  { from: "New Delhi", to: "Varanasi", tag: "Kashi Express" },
  { from: "Hyderabad", to: "Bengaluru", tag: "Deccan Rapid" },
  { from: "Kolkata", to: "New Delhi", tag: "Howrah Trunk" }
];

// --- 2. Pan-India Express & Metro Timetable Dataset ---
const TRAIN_SCHEDULE = [
  {
    trainNo: "22436",
    trainName: "Vande Bharat Express",
    from: "New Delhi",
    to: "Varanasi",
    corridorGroup: "Golden Quadrilateral",
    depTime: "06:00",
    arrTime: "14:00",
    depHour: 6.0,
    arrHour: 14.0,
    days: "Daily (Exc. Thu)",
    runningDays: ["M", "T", "W", "-", "F", "S", "S"],
    avgSpeed: 109,
    punctuality: 98.4,
    amenities: ["5G Wi-Fi", "Gourmet Pantry", "Bio-Vacuum Toilets", "360° Revolving Seats"],
    rakeComposition: ["LOCO", "EC1", "EC2", "CC1", "CC2", "CC3", "CC4", "CC5", "GEN1", "GEN2"],
    stops: [
      { station: "New Delhi", code: "NDLS", arr: "ORIGIN", dep: "06:00", halt: "--", platform: "16", distKm: 0, day: 1 },
      { station: "Aligarh", code: "ALJN", arr: "07:28", dep: "07:30", halt: "2m", platform: "3", distKm: 132, day: 1 },
      { station: "Kanpur", code: "CNB", arr: "10:08", dep: "10:13", halt: "5m", platform: "1", distKm: 441, day: 1 },
      { station: "Prayagraj", code: "PRYJ", arr: "12:08", dep: "12:12", halt: "4m", platform: "6", distKm: 635, day: 1 },
      { station: "Varanasi", code: "BSB", arr: "14:00", dep: "DEST", halt: "--", platform: "1", distKm: 771, day: 1 }
    ],
    status: "ON TIME",
    platform: "16",
    defaultCoach: "ac",
    seats: { "non-ac": 42, ac: 18, first: 6 }
  },
  {
    trainNo: "82901",
    trainName: "Tejas Bullet Corridor",
    from: "Mumbai",
    to: "Ahmedabad",
    corridorGroup: "Golden Quadrilateral",
    depTime: "06:40",
    arrTime: "13:05",
    depHour: 6.67,
    arrHour: 13.08,
    days: "Daily",
    runningDays: ["M", "T", "W", "T", "F", "S", "S"],
    avgSpeed: 118,
    punctuality: 99.1,
    amenities: ["High-Speed Wi-Fi", "Chef Catering", "Bio-Toilets", "Infotainment Screens"],
    rakeComposition: ["LOCO", "EC1", "CC1", "CC2", "CC3", "CC4", "CC5", "GEN1"],
    stops: [
      { station: "Mumbai", code: "MMCT", arr: "ORIGIN", dep: "06:40", halt: "--", platform: "4", distKm: 0, day: 1 },
      { station: "Thane", code: "TNA", arr: "07:12", dep: "07:14", halt: "2m", platform: "5", distKm: 34, day: 1 },
      { station: "Vadodara", code: "BRC", arr: "11:25", dep: "11:30", halt: "5m", platform: "2", distKm: 392, day: 1 },
      { station: "Anand", code: "ANND", arr: "12:04", dep: "12:06", halt: "2m", platform: "1", distKm: 428, day: 1 },
      { station: "Ahmedabad", code: "ADI", arr: "13:05", dep: "DEST", halt: "--", platform: "1", distKm: 503, day: 1 }
    ],
    status: "BOARDING",
    platform: "4",
    defaultCoach: "first",
    seats: { "non-ac": 30, ac: 11, first: 4 }
  },
  {
    trainNo: "12007",
    trainName: "Shatabdi Metro Rapid",
    from: "Chennai",
    to: "Bengaluru",
    corridorGroup: "Golden Quadrilateral",
    depTime: "07:15",
    arrTime: "12:10",
    depHour: 7.25,
    arrHour: 12.17,
    days: "Daily (Exc. Wed)",
    runningDays: ["M", "T", "-", "T", "F", "S", "S"],
    avgSpeed: 96,
    punctuality: 97.6,
    amenities: ["Onboard Wi-Fi", "South Indian Pantry", "Bio-Toilets", "USB Power Ports"],
    rakeComposition: ["LOCO", "EC1", "CC1", "CC2", "CC3", "CC4", "GEN1", "GEN2"],
    stops: [
      { station: "Chennai", code: "MAS", arr: "ORIGIN", dep: "07:15", halt: "--", platform: "2", distKm: 0, day: 1 },
      { station: "Avadi", code: "AVD", arr: "07:36", dep: "07:38", halt: "2m", platform: "1", distKm: 21, day: 1 },
      { station: "Vellore", code: "KPD", arr: "08:52", dep: "08:55", halt: "3m", platform: "2", distKm: 130, day: 1 },
      { station: "Bengaluru", code: "SBC", arr: "12:10", dep: "DEST", halt: "--", platform: "5", distKm: 331, day: 1 }
    ],
    status: "ON TIME",
    platform: "2",
    defaultCoach: "ac",
    seats: { "non-ac": 54, ac: 24, first: 9 }
  },
  {
    trainNo: "RRTS-01",
    trainName: "Namo Bharat RRTS",
    from: "New Delhi",
    to: "Meerut",
    corridorGroup: "Regional RRTS",
    depTime: "08:30",
    arrTime: "09:25",
    depHour: 8.5,
    arrHour: 9.42,
    days: "Every 15m",
    runningDays: ["M", "T", "W", "T", "F", "S", "S"],
    avgSpeed: 135,
    punctuality: 99.6,
    amenities: ["5G Wi-Fi", "Luggage Racks", "Priority Women Coach", "Dynamic Route LEDs"],
    rakeComposition: ["FC1", "AC1", "AC2", "AC3", "GEN1", "GEN2"],
    stops: [
      { station: "New Delhi", code: "NDLS", arr: "ORIGIN", dep: "08:30", halt: "--", platform: "1", distKm: 0, day: 1 },
      { station: "Ghaziabad", code: "GZB", arr: "08:48", dep: "08:50", halt: "2m", platform: "2", distKm: 26, day: 1 },
      { station: "Meerut", code: "MTC", arr: "09:25", dep: "DEST", halt: "--", platform: "1", distKm: 72, day: 1 }
    ],
    status: "ON TIME",
    platform: "1",
    defaultCoach: "ac",
    seats: { "non-ac": 88, ac: 46, first: 14 }
  },
  {
    trainNo: "12123",
    trainName: "Deccan Queen Express",
    from: "Mumbai",
    to: "Pune",
    corridorGroup: "Regional RRTS",
    depTime: "09:45",
    arrTime: "12:55",
    depHour: 9.75,
    arrHour: 12.92,
    days: "Daily",
    runningDays: ["M", "T", "W", "T", "F", "S", "S"],
    avgSpeed: 84,
    punctuality: 96.8,
    amenities: ["Vista Dining Car", "Wi-Fi", "Bio-Toilets", "Panoramic Windows"],
    rakeComposition: ["LOCO", "EC1", "CC1", "CC2", "CC3", "GEN1", "GEN2", "GEN3"],
    stops: [
      { station: "Mumbai", code: "CSMT", arr: "ORIGIN", dep: "09:45", halt: "--", platform: "7", distKm: 0, day: 1 },
      { station: "Thane", code: "TNA", arr: "10:15", dep: "10:17", halt: "2m", platform: "4", distKm: 34, day: 1 },
      { station: "Panvel", code: "PNVL", arr: "10:48", dep: "10:51", halt: "3m", platform: "2", distKm: 62, day: 1 },
      { station: "Pune", code: "PUNE", arr: "12:55", dep: "DEST", halt: "--", platform: "1", distKm: 136, day: 1 }
    ],
    status: "FAST FILLING",
    platform: "7",
    defaultCoach: "ac",
    seats: { "non-ac": 19, ac: 7, first: 2 }
  },
  {
    trainNo: "12785",
    trainName: "Kacheguda Deccan Rapid",
    from: "Hyderabad",
    to: "Bengaluru",
    corridorGroup: "North-South",
    depTime: "10:15",
    arrTime: "18:45",
    depHour: 10.25,
    arrHour: 18.75,
    days: "Daily",
    runningDays: ["M", "T", "W", "T", "F", "S", "S"],
    avgSpeed: 92,
    punctuality: 95.9,
    amenities: ["Pantry Car", "Wi-Fi", "Bio-Toilets", "Reading Lamps"],
    rakeComposition: ["LOCO", "EC1", "CC1", "CC2", "CC3", "CC4", "GEN1", "GEN2"],
    stops: [
      { station: "Hyderabad", code: "HYB", arr: "ORIGIN", dep: "10:15", halt: "--", platform: "5", distKm: 0, day: 1 },
      { station: "Mahbubnagar", code: "MBNR", arr: "11:32", dep: "11:34", halt: "2m", platform: "1", distKm: 98, day: 1 },
      { station: "Kurnool", code: "KRNT", arr: "13:10", dep: "13:13", halt: "3m", platform: "2", distKm: 215, day: 1 },
      { station: "Anantapur", code: "ATP", arr: "15:25", dep: "15:28", halt: "3m", platform: "1", distKm: 368, day: 1 },
      { station: "Hindupur", code: "HUP", arr: "16:58", dep: "17:00", halt: "2m", platform: "2", distKm: 472, day: 1 },
      { station: "Bengaluru", code: "SBC", arr: "18:45", dep: "DEST", halt: "--", platform: "8", distKm: 569, day: 1 }
    ],
    status: "ON TIME",
    platform: "5",
    defaultCoach: "ac",
    seats: { "non-ac": 61, ac: 29, first: 8 }
  },
  {
    trainNo: "12259",
    trainName: "Duronto Super Bullet",
    from: "Kolkata",
    to: "New Delhi",
    corridorGroup: "East-West",
    depTime: "11:30",
    arrTime: "23:15",
    depHour: 11.5,
    arrHour: 23.25,
    days: "Mon, Wed, Fri, Sun",
    runningDays: ["M", "-", "W", "-", "F", "-", "S"],
    avgSpeed: 128,
    punctuality: 97.2,
    amenities: ["All-Meals Included", "5G Wi-Fi", "Bio-Toilets", "Automated Doors"],
    rakeComposition: ["LOCO", "EC1", "EC2", "CC1", "CC2", "CC3", "CC4", "GEN1"],
    stops: [
      { station: "Kolkata", code: "KOAA", arr: "ORIGIN", dep: "11:30", halt: "--", platform: "9", distKm: 0, day: 1 },
      { station: "Asansol", code: "ASN", arr: "13:25", dep: "13:28", halt: "3m", platform: "4", distKm: 214, day: 1 },
      { station: "Dhanbad", code: "DHN", arr: "14:15", dep: "14:20", halt: "5m", platform: "2", distKm: 273, day: 1 },
      { station: "Gaya", code: "GAYA", arr: "16:12", dep: "16:15", halt: "3m", platform: "1", distKm: 472, day: 1 },
      { station: "Prayagraj", code: "PRYJ", arr: "19:10", dep: "19:15", halt: "5m", platform: "4", distKm: 834, day: 1 },
      { station: "Kanpur", code: "CNB", arr: "20:52", dep: "20:56", halt: "4m", platform: "2", distKm: 1038, day: 1 },
      { station: "New Delhi", code: "NDLS", arr: "23:15", dep: "DEST", halt: "--", platform: "12", distKm: 1488, day: 1 }
    ],
    status: "FAST FILLING",
    platform: "9",
    defaultCoach: "first",
    seats: { "non-ac": 14, ac: 6, first: 3 }
  },
  {
    trainNo: "12951",
    trainName: "Mumbai Rajdhani Express",
    from: "Mumbai",
    to: "New Delhi",
    corridorGroup: "Golden Quadrilateral",
    depTime: "16:30",
    arrTime: "23:30",
    depHour: 16.5,
    arrHour: 23.5,
    days: "Daily",
    runningDays: ["M", "T", "W", "T", "F", "S", "S"],
    avgSpeed: 132,
    punctuality: 98.9,
    amenities: ["Executive Lounge", "5G Wi-Fi", "Gourmet Meals", "Bio-Vacuum Toilets"],
    rakeComposition: ["LOCO", "EC1", "EC2", "CC1", "CC2", "CC3", "CC4", "GEN1"],
    stops: [
      { station: "Mumbai", code: "MMCT", arr: "ORIGIN", dep: "16:30", halt: "--", platform: "3", distKm: 0, day: 1 },
      { station: "Vadodara", code: "BRC", arr: "19:45", dep: "19:50", halt: "5m", platform: "1", distKm: 392, day: 1 },
      { station: "Ratlam", code: "RTM", arr: "21:20", dep: "21:23", halt: "3m", platform: "4", distKm: 648, day: 1 },
      { station: "Kota", code: "KOTA", arr: "22:18", dep: "22:22", halt: "4m", platform: "2", distKm: 896, day: 1 },
      { station: "New Delhi", code: "NDLS", arr: "23:30", dep: "DEST", halt: "--", platform: "3", distKm: 1314, day: 1 }
    ],
    status: "SCHEDULED",
    platform: "3",
    defaultCoach: "first",
    seats: { "non-ac": 38, ac: 16, first: 5 }
  },
  {
    trainNo: "12002",
    trainName: "Bhopal Shatabdi Express",
    from: "New Delhi",
    to: "Bhopal",
    corridorGroup: "North-South",
    depTime: "18:00",
    arrTime: "23:50",
    depHour: 18.0,
    arrHour: 23.83,
    days: "Daily",
    runningDays: ["M", "T", "W", "T", "F", "S", "S"],
    avgSpeed: 112,
    punctuality: 98.1,
    amenities: ["Onboard Wi-Fi", "Gourmet Pantry", "Bio-Toilets", "Reading Lights"],
    rakeComposition: ["LOCO", "EC1", "CC1", "CC2", "CC3", "CC4", "GEN1"],
    stops: [
      { station: "New Delhi", code: "NDLS", arr: "ORIGIN", dep: "18:00", halt: "--", platform: "1", distKm: 0, day: 1 },
      { station: "Agra", code: "AGC", arr: "19:52", dep: "19:55", halt: "3m", platform: "2", distKm: 204, day: 1 },
      { station: "Gwalior", code: "GWL", arr: "21:05", dep: "21:08", halt: "3m", platform: "1", distKm: 325, day: 1 },
      { station: "Jhansi", code: "VGLJ", arr: "22:08", dep: "22:13", halt: "5m", platform: "3", distKm: 424, day: 1 },
      { station: "Bhopal", code: "BPL", arr: "23:50", dep: "DEST", halt: "--", platform: "1", distKm: 702, day: 1 }
    ],
    status: "SCHEDULED",
    platform: "1",
    defaultCoach: "ac",
    seats: { "non-ac": 45, ac: 21, first: 7 }
  }
];

const TIMETABLE_FILTERS = [
  "All Corridors",
  "Golden Quadrilateral",
  "North-South",
  "East-West",
  "Regional RRTS"
];

// --- 3. Live Train Tracker Fleet Dataset ---
const LIVE_TRACKED_TRAINS = [
  {
    trainNo: "22436",
    trainName: "Vande Bharat Express",
    from: "New Delhi",
    to: "Varanasi",
    baseSpeed: 132,
    initialProgress: 62.5,
    doorSide: "LEFT",
    crowdLevel: "Moderate (68%)",
    stations: [
      { name: "New Delhi", code: "NDLS", pct: 0, platform: "16" },
      { name: "Aligarh", code: "ALJN", pct: 22, platform: "3" },
      { name: "Kanpur", code: "CNB", pct: 56, platform: "1" },
      { name: "Prayagraj", code: "PRYJ", pct: 80, platform: "6" },
      { name: "Varanasi", code: "BSB", pct: 100, platform: "1" }
    ]
  },
  {
    trainNo: "12951",
    trainName: "Mumbai Rajdhani Express",
    from: "Mumbai",
    to: "New Delhi",
    baseSpeed: 138,
    initialProgress: 44.0,
    doorSide: "RIGHT",
    crowdLevel: "High (84%)",
    stations: [
      { name: "Mumbai", code: "MMCT", pct: 0, platform: "3" },
      { name: "Vadodara", code: "BRC", pct: 30, platform: "1" },
      { name: "Ratlam", code: "RTM", pct: 52, platform: "4" },
      { name: "Kota", code: "KOTA", pct: 74, platform: "2" },
      { name: "New Delhi", code: "NDLS", pct: 100, platform: "3" }
    ]
  },
  {
    trainNo: "20607",
    trainName: "Chennai–Mysuru Vande Bharat",
    from: "Chennai",
    to: "Mysuru",
    baseSpeed: 124,
    initialProgress: 58.0,
    doorSide: "LEFT",
    crowdLevel: "Optimal (52%)",
    stations: [
      { name: "Chennai", code: "MAS", pct: 0, platform: "2" },
      { name: "Vellore", code: "KPD", pct: 28, platform: "2" },
      { name: "Bengaluru", code: "SBC", pct: 72, platform: "5" },
      { name: "Mysuru", code: "MYS", pct: 100, platform: "1" }
    ]
  },
  {
    trainNo: "12301",
    trainName: "Howrah Rajdhani Express",
    from: "Kolkata",
    to: "New Delhi",
    baseSpeed: 134,
    initialProgress: 51.5,
    doorSide: "RIGHT",
    crowdLevel: "High (89%)",
    stations: [
      { name: "Kolkata", code: "HWH", pct: 0, platform: "9" },
      { name: "Dhanbad", code: "DHN", pct: 24, platform: "2" },
      { name: "Gaya", code: "GAYA", pct: 46, platform: "1" },
      { name: "Prayagraj", code: "PRYJ", pct: 72, platform: "4" },
      { name: "New Delhi", code: "NDLS", pct: 100, platform: "12" }
    ]
  },
  {
    trainNo: "82901",
    trainName: "Ahmedabad–Mumbai Tejas",
    from: "Ahmedabad",
    to: "Mumbai",
    baseSpeed: 145,
    initialProgress: 74.2,
    doorSide: "LEFT",
    crowdLevel: "Optimal (54%)",
    stations: [
      { name: "Ahmedabad", code: "ADI", pct: 0, platform: "1" },
      { name: "Vadodara", code: "BRC", pct: 24, platform: "2" },
      { name: "Thane", code: "TNA", pct: 86, platform: "5" },
      { name: "Mumbai", code: "MMCT", pct: 100, platform: "4" }
    ]
  },
  {
    trainNo: "12002",
    trainName: "Bhopal Shatabdi Express",
    from: "New Delhi",
    to: "Bhopal",
    baseSpeed: 126,
    initialProgress: 81.0,
    doorSide: "LEFT",
    crowdLevel: "Moderate (63%)",
    stations: [
      { name: "New Delhi", code: "NDLS", pct: 0, platform: "1" },
      { name: "Agra", code: "AGC", pct: 29, platform: "2" },
      { name: "Gwalior", code: "GWL", pct: 52, platform: "1" },
      { name: "Jhansi", code: "VGLJ", pct: 70, platform: "3" },
      { name: "Bhopal", code: "BPL", pct: 100, platform: "1" }
    ]
  }
];

const UPI_PROVIDERS = [
  {
    id: 'paytm',
    name: 'Paytm UPI',
    handle: '@paytm',
    badge: 'INSTANT',
    accent: 'from-sky-400 to-blue-600',
    borderActive: 'border-sky-400 bg-sky-950/60 shadow-[0_0_20px_rgba(56,189,248,0.22)]',
    shortCode: 'PTM'
  },
  {
    id: 'gpay',
    name: 'Google Pay',
    handle: '@okicici',
    badge: 'POPULAR',
    accent: 'from-emerald-400 via-blue-500 to-amber-400',
    borderActive: 'border-emerald-400 bg-emerald-950/60 shadow-[0_0_20px_rgba(16,185,129,0.22)]',
    shortCode: 'GPay'
  },
  {
    id: 'phonepe',
    name: 'PhonePe UPI',
    handle: '@ybl',
    badge: 'ZERO FEE',
    accent: 'from-purple-400 to-indigo-600',
    borderActive: 'border-purple-400 bg-purple-950/60 shadow-[0_0_20px_rgba(168,85,247,0.22)]',
    shortCode: 'Pe'
  },
  {
    id: 'bhim',
    name: 'BHIM / QR UPI',
    handle: '@upi',
    badge: 'GOVT UPI',
    accent: 'from-orange-400 to-emerald-500',
    borderActive: 'border-orange-400 bg-orange-950/60 shadow-[0_0_20px_rgba(251,146,60,0.22)]',
    shortCode: 'BHIM'
  }
];

const COACH_TYPES = {
  "non-ac": { label: "Non-AC Coach", desc: "20% Discount Rate", icon: Wind, multiplier: 0.8 },
  "ac": { label: "Metro AC Coach", desc: "Standard Comfort", icon: Snowflake, multiplier: 1.0 },
  "first": { label: "First Class / Express AC", desc: "1.5x Express Rate", icon: Crown, multiplier: 1.5 }
};

const INITIAL_SAMPLE_TICKET = {
  id: "MTR-9901-ACTIVE",
  phone: "9876543210",
  email: "aarav.sharma@metroconnect.in",
  paymentMethod: "Google Pay (@okicici)",
  upiTxnId: "UPI-409182736451",
  from: "New Delhi",
  to: "Mumbai",
  trainNo: "12951",
  trainName: "Mumbai Rajdhani Express",
  distanceKm: 1314,
  corridor: "Golden Quadrilateral",
  coach: "ac",
  passengers: { adults: 2, children: 0 },
  passengerDetails: [
    { name: "Aarav Sharma", age: "32", gender: "M", type: "Adult", idTag: "AADHAAR-8841", seat: "B4-18" },
    { name: "Ananya Sharma", age: "29", gender: "F", type: "Adult", idTag: "AADHAAR-8842", seat: "B4-19" }
  ],
  status: "CONFIRMED",
  seat: "B4-18, B4-19",
  platform: "3",
  departure: "16:30 Today",
  amount: 3194,
  date: "Today",
  time: "16:30"
};

const OFFLINE_VAULT_KEY = "metroconnect_offline_passes_v2";

// --- Helper: Build Live Trackable Train Object from ANY Booked Ticket ---
function buildTrackedTrainFromTicket(ticket) {
  if (!ticket) return null;
  const existing = LIVE_TRACKED_TRAINS.find(
    (t) =>
      t.trainNo === ticket.trainNo &&
      t.from.toLowerCase() === ticket.from.toLowerCase() &&
      t.to.toLowerCase() === ticket.to.toLowerCase()
  );
  if (existing) {
    return {
      ...existing,
      linkedTicket: ticket
    };
  }

  const originCity = INDIAN_CITIES.find((c) => c.name === ticket.from);
  const destCity = INDIAN_CITIES.find((c) => c.name === ticket.to);
  let midStation = { name: "Central Junction", code: "CNJ", pct: 50, platform: "2" };

  if (originCity && destCity) {
    const midLat = (originCity.lat + destCity.lat) / 2;
    const midLon = (originCity.lon + destCity.lon) / 2;
    let best = null;
    let bestDist = Infinity;
    for (const c of INDIAN_CITIES) {
      if (c.name === originCity.name || c.name === destCity.name) continue;
      const d = Math.hypot(c.lat - midLat, c.lon - midLon);
      if (d < bestDist) {
        bestDist = d;
        best = c;
      }
    }
    if (best) {
      midStation = {
        name: best.name,
        code: best.name.slice(0, 4).toUpperCase(),
        pct: 50,
        platform: "2"
      };
    }
  }

  return {
    trainNo: ticket.trainNo || "EXP-09",
    trainName: ticket.trainName || "Metro Connect Rapid",
    from: ticket.from,
    to: ticket.to,
    baseSpeed: 128,
    initialProgress: 34.5,
    doorSide: "LEFT",
    crowdLevel: "Confirmed Seat (" + (ticket.seat || "A1-04") + ")",
    linkedTicket: ticket,
    stations: [
      {
        name: ticket.from,
        code: ticket.from.slice(0, 4).toUpperCase(),
        pct: 0,
        platform: ticket.platform || "1"
      },
      midStation,
      {
        name: ticket.to,
        code: ticket.to.slice(0, 4).toUpperCase(),
        pct: 100,
        platform: "1"
      }
    ]
  };
}

// --- PWA Manifest, SVG App Icon & Service Worker Strings ---
const PWA_APP_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d1117"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
    <linearGradient id="neon" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#00f2fe"/>
      <stop offset="100%" stop-color="#00ff88"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#bg)"/>
  <rect x="24" y="24" width="464" height="464" rx="92" fill="none" stroke="url(#neon)" stroke-width="10" opacity="0.75"/>
  <path d="M128 320 L165 170 C175 135 205 118 256 118 C307 118 337 135 347 170 L384 320 Z" fill="#e2e8f0"/>
  <path d="M180 175 C188 152 212 142 256 142 C300 142 324 152 332 175 L344 228 L168 228 Z" fill="#0f172a"/>
  <rect x="148" y="256" width="216" height="22" rx="11" fill="url(#neon)"/>
  <circle cx="185" cy="296" r="14" fill="#00f2fe"/>
  <circle cx="327" cy="296" r="14" fill="#00f2fe"/>
  <path d="M104 374 L408 374" stroke="url(#neon)" stroke-width="14" stroke-linecap="round"/>
</svg>`;

const PWA_ICON_DATA_URL = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(PWA_APP_ICON_SVG)}`;

const PWA_MANIFEST_OBJECT = {
  name: "MetroConnect India • High-Speed Rail & Metro",
  short_name: "MetroConnect",
  description: "Next-gen intercity & metro rail booking across 205 Indian hubs with UPI payments, OTP security & offline AFC gate QR passes.",
  start_url: ".",
  scope: ".",
  display: "standalone",
  orientation: "portrait-primary",
  background_color: "#0d1117",
  theme_color: "#00f2fe",
  icons: [
    { src: PWA_ICON_DATA_URL, sizes: "192x192", type: "image/svg+xml", purpose: "any maskable" },
    { src: PWA_ICON_DATA_URL, sizes: "512x512", type: "image/svg+xml", purpose: "any maskable" }
  ]
};

const PWA_SERVICE_WORKER_CODE = `const CACHE_NAME = 'metroconnect-gate-v2';
self.addEventListener('install', (event) => {
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).catch(() => cached))
  );
});`;

// --- Exact Haversine Rail Distance Calculator (with 1.14x Indian Rail Curvature Factor) ---
function calculateExactRailDistance(cityA, cityB) {
  if (!cityA || !cityB || cityA.name === cityB.name) return 0;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(cityB.lat - cityA.lat);
  const dLon = toRad(cityB.lon - cityA.lon);
  const lat1 = toRad(cityA.lat);
  const lat2 = toRad(cityB.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.max(12, Math.round(R * c * 1.14));
}

function estimateTravelTime(distanceKm) {
  if (!distanceKm) return "0m";
  const totalMinutes = Math.round((distanceKm / 95) * 60);
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return hrs === 0 ? `${mins}m` : `${hrs}h ${mins}m`;
}

// --- Safe Web Audio Feedback ---
function playUiSound(type = 'click') {
  try {
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, ctx.currentTime);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    }
  } catch {
    // Ignore blocked audio contexts in restricted sandboxes
  }
}

// --- 4. Permanently Centered, Grounded High-Speed Train Animation ---
const TrainAnimation = () => {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: normY * -5, y: normX * 7 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const renderAdvancedWheel = (cx, cy, idSuffix) => (
    <g key={idSuffix}>
      <ellipse cx={cx} cy={cy + 15.5} rx="8.5" ry="2.2" fill="#00f2fe" opacity="0.78" />
      <circle cx={cx} cy={cy} r="15.5" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2.4" />
      <circle cx={cx} cy={cy} r="12.5" fill="#0f172a" stroke="#64748b" strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r="9.5" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="2.5 1.5" />

      <g
        style={{
          transformOrigin: `${cx}px ${cy}px`,
          animation: 'metroWheelSpin 0.34s linear infinite'
        }}
      >
        {[0, 60, 120].map((angle) => (
          <line
            key={angle}
            x1={cx - 11}
            y1={cy}
            x2={cx + 11}
            y2={cy}
            stroke="#e2e8f0"
            strokeWidth="1.8"
            strokeLinecap="round"
            transform={`rotate(${angle} ${cx} ${cy})`}
          />
        ))}
        <circle cx={cx + 6.5} cy={cy} r="1.2" fill="#00f2fe" />
        <circle cx={cx - 6.5} cy={cy} r="1.2" fill="#00f2fe" />
        <circle cx={cx} cy={cy + 6.5} r="1.2" fill="#00f2fe" />
        <circle cx={cx} cy={cy - 6.5} r="1.2" fill="#00f2fe" />
      </g>

      <path
        d={`M ${cx - 11} ${cy - 7} A 13 13 0 0 1 ${cx - 4} ${cy - 12.5} L ${cx - 2.5} ${cy - 9} A 9 9 0 0 0 ${cx - 7.5} ${cy - 5} Z`}
        fill="#00f2fe"
        stroke="#0f172a"
        strokeWidth="0.6"
      />
      <circle cx={cx} cy={cy} r="4.2" fill="#334155" stroke="#00f2fe" strokeWidth="1.3" />
      <circle cx={cx} cy={cy} r="1.5" fill="#f8fafc" />
    </g>
  );

  const renderBogieFrame = (x1, x2, cy, idSuffix) => {
    const midX = (x1 + x2) / 2;
    return (
      <g key={idSuffix}>
        <path
          d={`M ${x1 - 12} ${cy - 3} L ${x1 + 10} ${cy - 8} L ${x2 - 10} ${cy - 8} L ${x2 + 12} ${cy - 3} L ${x2 + 8} ${cy + 3} L ${x2 - 14} ${cy + 1} L ${x1 + 14} ${cy + 1} L ${x1 - 8} ${cy + 3} Z`}
          fill="#1e293b"
          stroke="#64748b"
          strokeWidth="1.1"
        />
        {[-12, 12].map((offset, i) => (
          <g key={i}>
            <rect
              x={midX + offset - 4}
              y={cy - 12}
              width="8"
              height="10"
              rx="1.5"
              fill="#0f172a"
              stroke="#475569"
              strokeWidth="0.8"
            />
            <line x1={midX + offset - 3.5} y1={cy - 10} x2={midX + offset + 3.5} y2={cy - 8.5} stroke="#00f2fe" strokeWidth="1.3" />
            <line x1={midX + offset - 3.5} y1={cy - 7} x2={midX + offset + 3.5} y2={cy - 5.5} stroke="#00f2fe" strokeWidth="1.3" />
            <line x1={midX + offset - 3.5} y1={cy - 4} x2={midX + offset + 3.5} y2={cy - 2.5} stroke="#00f2fe" strokeWidth="1.3" />
          </g>
        ))}
        <line x1={midX - 24} y1={cy - 11} x2={midX + 2} y2={cy - 3} stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
        <line x1={midX - 18} y1={cy - 9.2} x2={midX - 6} y2={cy - 5.5} stroke="#ffb700" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    );
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className="relative w-full h-56 overflow-hidden flex items-center justify-center rounded-3xl border border-cyan-500/25 bg-slate-950/85 shadow-[0_0_45px_rgba(0,242,254,0.09)] backdrop-blur-md mb-8 group cursor-crosshair select-none"
    >
      <style>{`
        @keyframes metroTrackScroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes metroWheelSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes metroBeamPulse {
          0%, 100% { opacity: 0.72; }
          50% { opacity: 0.96; }
        }
      `}</style>

      {/* Cyber Tunnel Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00f2fe0d_1px,transparent_1px),linear-gradient(to_bottom,#00f2fe0d_1px,transparent_1px)] bg-[size:32px_32px]" />

      {/* PARALLAX LAYER 1 (Slow): Distant Metro Skyline */}
      <div className="absolute bottom-9 left-0 right-0 h-20 overflow-hidden pointer-events-none opacity-35">
        <div
          style={{ animation: 'metroTrackScroll 16s linear infinite' }}
          className="w-[200%] h-full flex items-end will-change-transform"
        >
          {[0, 1].map((half) => (
            <div key={half} className="w-1/2 h-full flex items-end justify-around px-2 gap-3">
              {[36, 54, 28, 64, 42, 58, 32, 48, 68, 38, 52, 30, 60, 44].map((h, i) => (
                <div
                  key={`${half}-${i}`}
                  style={{ height: `${h}px` }}
                  className="flex-1 bg-slate-800/85 border-t border-cyan-500/30 rounded-t-sm relative"
                >
                  {i % 2 === 0 && (
                    <div className="w-1.5 h-1.5 bg-cyan-400/70 rounded-full mx-auto mt-1.5" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* PARALLAX LAYER 2 (Fast): Overhead 25kV Catenary Wires & Rushing Gantry Poles */}
      <div className="absolute top-5 left-0 right-0 pointer-events-none">
        <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent" />
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-slate-400/50 to-transparent mt-2" />
        <div
          style={{ animation: 'metroTrackScroll 1.6s linear infinite' }}
          className="w-[200%] flex -mt-3.5 will-change-transform"
        >
          {[0, 1].map((half) => (
            <div key={half} className="w-1/2 flex justify-around">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={`${half}-${idx}`} className="flex flex-col items-center opacity-60">
                  <div className="w-6 h-[2px] bg-cyan-400/80" />
                  <div className="w-2 h-1.5 bg-amber-400/80 rounded-sm my-[1px]" />
                  <div className="w-[2.5px] h-16 bg-gradient-to-b from-slate-400/75 to-transparent" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* PARALLAX LAYER 3 (High-Speed): Wind Slipstream Streaks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-45">
        <div
          style={{ animation: 'metroTrackScroll 0.85s linear infinite' }}
          className="w-[200%] h-full flex will-change-transform"
        >
          {[0, 1].map((half) => (
            <div key={half} className="w-1/2 h-full relative">
              <div className="absolute top-10 left-[8%] w-36 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
              <div className="absolute top-16 left-[52%] w-48 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
              <div className="absolute top-24 left-[22%] w-40 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
              <div className="absolute top-32 left-[68%] w-44 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent" />
            </div>
          ))}
        </div>
      </div>

      {/* PARALLAX LAYER 4 (Fastest): Steel Railhead & Rapid Concrete Sleepers */}
      <div className="absolute bottom-3.5 left-0 right-0 pointer-events-none">
        <div className="w-full h-[3.5px] bg-gradient-to-r from-slate-400 via-cyan-200 to-slate-400 shadow-[0_0_12px_rgba(0,242,254,0.6)] relative overflow-hidden">
          <div
            style={{ animation: 'metroTrackScroll 0.55s linear infinite' }}
            className="w-[200%] h-full flex will-change-transform"
          >
            {[0, 1].map((half) => (
              <div key={half} className="w-1/2 h-full flex justify-around items-center">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="w-12 h-[2px] bg-white/90 rounded-full" />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="w-full h-4 bg-slate-900/95 border-b border-slate-700/80 overflow-hidden relative">
          <div
            style={{ animation: 'metroTrackScroll 0.36s linear infinite' }}
            className="w-[200%] h-full flex will-change-transform"
          >
            {[0, 1].map((half) => (
              <div key={half} className="w-1/2 h-full flex items-center justify-around">
                {Array.from({ length: 28 }).map((_, i) => (
                  <div
                    key={`${half}-${i}`}
                    className="w-2.5 h-3 bg-slate-600/85 border-x border-slate-400/45 transform -skew-x-12"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Undercarriage Track Glow */}
      <div className="absolute bottom-5 w-3/4 h-3 bg-cyan-400/20 blur-lg rounded-full pointer-events-none" />

      {/* 100% PERMANENTLY CENTERED & GROUNDED TRAIN */}
      <div
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 180ms ease-out'
        }}
        className="relative z-10 w-full flex items-end justify-center px-2 mb-[15px] opacity-100 visible"
      >
        <div className="relative w-[345px] sm:w-[620px] md:w-[690px] h-[126px]">
          <svg
            viewBox="0 0 740 132"
            className="w-full h-full overflow-visible drop-shadow-[0_10px_18px_rgba(0,0,0,0.85)]"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="trainSilverShell" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="22%" stopColor="#e2e8f0" />
                <stop offset="68%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
              <linearGradient id="chassisDark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="trainBlueBand" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1e3a8a" />
                <stop offset="50%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#00f2fe" />
              </linearGradient>
              <linearGradient id="locoWindshield" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="50%" stopColor="#090d16" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
              <linearGradient id="passengerGlass" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="55%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="locoHeadBeam" x1="0" y1="0.5" x2="1" y2="0.5">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="30%" stopColor="#00f2fe" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#00f2fe" stopOpacity="0" />
              </linearGradient>
            </defs>

            <rect x="95" y="21" width="68" height="6" rx="2" fill="#475569" stroke="#94a3b8" strokeWidth="0.8" />
            <line x1="105" y1="24" x2="153" y2="24" stroke="#0f172a" strokeWidth="1.2" strokeDasharray="3 2" />

            <g stroke="#cbd5e1" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <rect x="215" y="22" width="32" height="4" rx="1.5" fill="#334155" stroke="none" />
              <polyline points="223,22 240,12 220,3" />
              <line x1="208" y1="3" x2="234" y2="3" stroke="#00f2fe" strokeWidth="2.4" />
            </g>

            <rect x="335" y="20" width="76" height="7" rx="2" fill="#334155" stroke="#94a3b8" strokeWidth="0.8" />
            <g stroke="#cbd5e1" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <rect x="495" y="22" width="32" height="4" rx="1.5" fill="#334155" stroke="none" />
              <polyline points="503,22 520,12 500,3" />
              <line x1="488" y1="3" x2="514" y2="3" stroke="#00f2fe" strokeWidth="2.4" />
            </g>

            <polygon
              points="712,78 740,62 740,104 712,92"
              fill="url(#locoHeadBeam)"
              style={{ animation: 'metroBeamPulse 1.6s ease-in-out infinite' }}
            />

            <path
              d="M 28 32 L 560 32 C 625 32 678 52 714 82 C 722 89 718 98 704 100 L 28 100 C 20 100 16 94 16 86 L 16 44 C 16 36 21 32 28 32 Z"
              fill="url(#trainSilverShell)"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />

            <path
              d="M 22 92 L 712 92 C 714 96 710 101 702 101 L 26 101 C 21 101 19 97 22 92 Z"
              fill="url(#chassisDark)"
            />

            <path
              d="M 18 68 L 688 68 L 706 80 L 18 80 Z"
              fill="url(#trainBlueBand)"
            />

            <path
              d="M 555 33 C 612 33 656 48 686 70 L 580 70 C 566 70 556 58 555 33 Z"
              fill="url(#locoWindshield)"
              stroke="#38bdf8"
              strokeWidth="1"
            />
            <line x1="628" y1="45" x2="652" y2="66" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="702" cy="84" rx="7" ry="3.5" fill="#ffffff" />
            <ellipse cx="702" cy="84" rx="11" ry="5.5" fill="#00f2fe" opacity="0.45" />

            <rect x="362" y="32" width="14" height="68" fill="#1e293b" stroke="#475569" strokeWidth="1" />
            <line x1="366" y1="33" x2="366" y2="99" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="372" y1="33" x2="372" y2="99" stroke="#0f172a" strokeWidth="1.5" />

            <rect x="44" y="42" width="22" height="48" rx="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
            <rect x="48" y="46" width="14" height="20" rx="2" fill="url(#passengerGlass)" />
            {[82, 120, 158, 196, 234, 272].map((wx, idx) => (
              <rect
                key={`c1w-${idx}`}
                x={wx}
                y="45"
                width="28"
                height="18"
                rx="3.5"
                fill="url(#passengerGlass)"
                stroke="#475569"
                strokeWidth="0.9"
              />
            ))}
            <rect x="316" y="42" width="22" height="48" rx="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
            <rect x="320" y="46" width="14" height="20" rx="2" fill="url(#passengerGlass)" />

            <rect x="392" y="42" width="22" height="48" rx="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
            <rect x="396" y="46" width="14" height="20" rx="2" fill="url(#passengerGlass)" />
            {[428, 466, 504].map((wx, idx) => (
              <rect
                key={`c2w-${idx}`}
                x={wx}
                y="45"
                width="28"
                height="18"
                rx="3.5"
                fill="url(#passengerGlass)"
                stroke="#475569"
                strokeWidth="0.9"
              />
            ))}

            {renderBogieFrame(76, 134, 112, "bogie-1")}
            {renderAdvancedWheel(76, 112, "w-1")}
            {renderAdvancedWheel(134, 112, "w-2")}

            {renderBogieFrame(252, 310, 112, "bogie-2")}
            {renderAdvancedWheel(252, 112, "w-3")}
            {renderAdvancedWheel(310, 112, "w-4")}

            {renderBogieFrame(426, 484, 112, "bogie-3")}
            {renderAdvancedWheel(426, 112, "w-5")}
            {renderAdvancedWheel(484, 112, "w-6")}

            {renderBogieFrame(588, 646, 112, "bogie-4")}
            {renderAdvancedWheel(588, 112, "w-7")}
            {renderAdvancedWheel(646, 112, "w-8")}
          </svg>
        </div>
      </div>

      {/* Subtle HUD Speed & Telemetry Overlay */}
      <div className="absolute top-3 left-4 z-20 flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-900/80 border border-cyan-500/30 text-[10px] font-mono text-cyan-300">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        <span>CRUISE 160 KM/H • KAVACH ATP</span>
      </div>
      <div className="absolute top-3 right-4 z-20 hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-700/80 text-[10px] font-mono text-slate-400">
        <span>25kV OHE • 3D TILT ACTIVE</span>
      </div>
    </div>
  );
};

// --- 8. Scannable 21x21 SVG QR Matrix + Real Code-128B 1D Barcode Generator ---
const CODE128_PATTERNS = [
  "212222","222122","222221","121223","121322","131222","122213","122312","132212","221213",
  "221312","231212","112232","122132","122231","113222","123122","123221","223211","221132",
  "221231","213212","223112","312131","311222","321122","321221","312212","322112","322211",
  "212123","212321","232121","111323","131123","131321","112313","132113","132311","211313",
  "231113","231311","112133","112331","132131","113123","113321","133121","313121","211331",
  "231131","213113","213311","213131","311123","311321","331121","312113","312311","332111",
  "314111","221411","431111","111224","111422","121124","121421","141122","141221","112214",
  "112412","122114","122411","142112","142211","241211","221114","413111","241112","134111",
  "111242","121142","121241","114212","124112","124211","411212","421112","421211","212141",
  "214121","412121","111143","111341","131141","114113","114311","411113","411311","113141",
  "114131","311141","411131","211412","211214","211232","2331112"
];

function encodeCode128B(text) {
  const clean = String(text || "MTR-9901").replace(/[^\x20-\x7E]/g, "");
  const codes = [104];
  let checksum = 104;
  for (let i = 0; i < clean.length; i++) {
    const val = clean.charCodeAt(i) - 32;
    codes.push(val);
    checksum += val * (i + 1);
  }
  codes.push(checksum % 103);
  codes.push(106);

  const bars = [];
  let cursor = 10;
  for (const code of codes) {
    const pattern = CODE128_PATTERNS[code] || CODE128_PATTERNS[0];
    for (let j = 0; j < pattern.length; j++) {
      const w = parseInt(pattern[j], 10);
      if (j % 2 === 0) {
        bars.push({ x: cursor, width: w });
      }
      cursor += w;
    }
  }
  return { bars, totalWidth: cursor + 10, label: clean };
}

const QRCodeMock = ({ seed = "MTR-9901", showBarcode = false }) => {
  const matrix = useMemo(() => {
    const size = 21;
    const grid = Array.from({ length: size }, () => Array(size).fill(false));
    const reserved = Array.from({ length: size }, () => Array(size).fill(false));

    const placeFinder = (r0, c0) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          reserved[rr][cc] = true;
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6 && (r === 0 || r === 6 || c === 0 || c === 6);
          const inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[rr][cc] = inOuter || inCore;
        }
      }
    };

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      reserved[6][i] = true;
      reserved[i][6] = true;
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    let hash = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    let bitIdx = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (reserved[r][c]) continue;
        const mix = Math.imul(hash ^ (bitIdx * 2654435761), 0x45d9f3b);
        grid[r][c] = ((mix >>> 16) & 1) === 1;
        bitIdx++;
      }
    }
    return grid;
  }, [seed]);

  const barcode = useMemo(() => encodeCode128B(seed), [seed]);

  return (
    <div className="flex flex-col items-center gap-3 mx-auto">
      <div className="w-36 h-36 bg-white p-2.5 rounded-xl shadow-inner flex items-center justify-center">
        <svg viewBox="-2 -2 25 25" className="w-full h-full" shapeRendering="crispEdges">
          <rect x="-2" y="-2" width="25" height="25" fill="#ffffff" />
          {matrix.map((row, r) =>
            row.map((dark, c) =>
              dark ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#020617" /> : null
            )
          )}
        </svg>
      </div>

      {showBarcode && (
        <div className="w-full max-w-[260px] bg-white px-3 pt-2.5 pb-1.5 rounded-xl shadow-inner flex flex-col items-center">
          <svg
            viewBox={`0 0 ${barcode.totalWidth} 44`}
            className="w-full h-11"
            preserveAspectRatio="none"
            shapeRendering="crispEdges"
          >
            <rect x="0" y="0" width={barcode.totalWidth} height="44" fill="#ffffff" />
            {barcode.bars.map((bar, idx) => (
              <rect key={idx} x={bar.x} y="2" width={bar.width} height="38" fill="#020617" />
            ))}
          </svg>
          <span className="text-[10px] font-mono font-black tracking-[0.22em] text-slate-950 mt-1">
            {barcode.label}
          </span>
        </div>
      )}
    </div>
  );
};

// --- 5. Searchable Indian City Autocomplete Selector ---
const CitySelector = ({ label, value, onChange, accentColor = "cyan", excludeCity }) => {
  const [query, setQuery] = useState(value || "");
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    setQuery(value || "");
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
        setQuery(value || "");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [value]);

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INDIAN_CITIES.filter(city => {
      if (city.name === excludeCity) return false;
      if (!q) return true;
      return (
        city.name.toLowerCase().includes(q) ||
        city.state.toLowerCase().includes(q) ||
        city.region.toLowerCase().includes(q) ||
        city.corridor.toLowerCase().includes(q)
      );
    }).slice(0, 45);
  }, [query, excludeCity]);

  const selectedObj = useMemo(
    () => INDIAN_CITIES.find(c => c.name === value),
    [value]
  );

  const iconColor = accentColor === "amber" ? "text-amber-400" : "text-cyan-400";
  const focusBorder = accentColor === "amber" ? "focus:border-amber-400" : "focus:border-cyan-400";

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex justify-between items-center mb-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</label>
        {selectedObj && (
          <span className="text-[11px] font-mono text-slate-400">
            {selectedObj.state} • {selectedObj.lat.toFixed(2)}°N, {selectedObj.lon.toFixed(2)}°E
          </span>
        )}
      </div>
      <div className="relative">
        <MapPin className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${iconColor}`} />
        <input
          type="text"
          value={query}
          onFocus={() => {
            setIsOpen(true);
            setQuery("");
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          placeholder={`Search ${INDIAN_CITIES.length} Indian cities or states...`}
          className={`w-full bg-slate-800/70 border border-slate-700 rounded-xl py-3 pl-11 pr-9 ${focusBorder} focus:outline-none text-white placeholder:text-slate-500 text-sm font-medium transition-colors`}
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              onChange("");
              setQuery("");
              setIsOpen(true);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="absolute z-40 mt-1.5 w-full max-h-60 overflow-y-auto rounded-xl bg-slate-900 border border-slate-700 shadow-2xl divide-y divide-slate-800/80"
          >
            {filteredCities.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500">
                No Indian station matched "{query}". Try another city or state name.
              </div>
            ) : (
              filteredCities.map((city) => (
                <button
                  key={city.name}
                  type="button"
                  onClick={() => {
                    playUiSound('click');
                    onChange(city.name);
                    setQuery(city.name);
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-slate-800/90 flex items-center justify-between transition-colors group"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {city.name}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {city.state} • <span className="text-cyan-500/80">{city.corridor}</span>
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {city.region}
                  </span>
                </button>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- 6. Interactive Corridor & Exact Distance Visualizer ---
const RouteCorridorVisualizer = ({ originCity, destCity, distanceKm, travelTime }) => {
  if (!originCity || !destCity) return null;

  const midLat = (originCity.lat + destCity.lat) / 2;
  const midLon = (originCity.lon + destCity.lon) / 2;
  const intermediateHub = useMemo(() => {
    let best = null;
    let bestDist = Infinity;
    for (const c of INDIAN_CITIES) {
      if (c.name === originCity.name || c.name === destCity.name) continue;
      const d = Math.hypot(c.lat - midLat, c.lon - midLon);
      if (d < bestDist) {
        bestDist = d;
        best = c;
      }
    }
    return best;
  }, [originCity, destCity, midLat, midLon]);

  const corridorName =
    originCity.corridor === destCity.corridor
      ? originCity.corridor
      : `${originCity.region}–${destCity.region} Inter-Corridor`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-2xl bg-slate-950/80 border border-cyan-500/30 shadow-[0_0_25px_rgba(0,242,254,0.06)] space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
            {corridorName}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold">
            {distanceKm.toLocaleString()} km
          </span>
          <span className="px-2.5 py-1 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 text-xs font-mono font-semibold flex items-center gap-1">
            <Clock className="w-3 h-3" /> {travelTime}
          </span>
        </div>
      </div>

      <div className="relative flex items-center justify-between px-2 py-2">
        <div className="z-10 flex flex-col items-start max-w-[32%]">
          <div className="w-3.5 h-3.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#00f2fe] mb-1.5" />
          <p className="text-xs font-bold text-white truncate w-full">{originCity.name}</p>
          <p className="text-[10px] text-slate-400 truncate w-full">{originCity.state}</p>
        </div>

        <div className="flex-1 mx-2 relative flex flex-col items-center">
          <div className="w-full h-[2px] bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-400 relative">
            <motion.div
              animate={{ left: ['0%', '92%'] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              className="absolute -top-2 w-4 h-4 rounded-full bg-slate-900 border border-cyan-300 flex items-center justify-center shadow-[0_0_10px_#00f2fe]"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
            </motion.div>
          </div>
          {intermediateHub && distanceKm > 120 && (
            <div className="mt-2 text-center">
              <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                Via {intermediateHub.name}
              </span>
            </div>
          )}
        </div>

        <div className="z-10 flex flex-col items-end max-w-[32%] text-right">
          <div className="w-3.5 h-3.5 rounded-full bg-amber-400 shadow-[0_0_12px_#ffb700] mb-1.5" />
          <p className="text-xs font-bold text-white truncate w-full">{destCity.name}</p>
          <p className="text-[10px] text-slate-400 truncate w-full">{destCity.state}</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-800/70">
        <span>Haversine Rail Distance (1.14x Track Factor)</span>
        <span className="font-mono text-slate-400">
          Δ {Math.abs(originCity.lat - destCity.lat).toFixed(2)}° Lat / {Math.abs(originCity.lon - destCity.lon).toFixed(2)}° Lon
        </span>
      </div>
    </motion.div>
  );
};

// --- 7. Toast Notification ---
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3600);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.9 }}
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl backdrop-blur-xl border z-[100] max-w-[92vw] ${
        type === 'success'
          ? 'bg-emerald-950/95 border-emerald-500/50 text-emerald-100'
          : type === 'error'
          ? 'bg-rose-950/95 border-rose-500/50 text-rose-100'
          : 'bg-slate-800/95 border-cyan-500/50 text-cyan-100'
      }`}
    >
      {type === 'success' ? <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" /> : type === 'error' ? <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" /> : <Info className="w-5 h-5 text-cyan-400 shrink-0" />}
      <span className="font-medium text-xs sm:text-sm tracking-wide">{message}</span>
    </motion.div>
  );
};

// --- 9. Dedicated Train Timetable & Visual Schedule Chart Modal Section ---
const TrainTimetableSection = ({ onSelectTrain }) => {
  const [selectedFilter, setSelectedFilter] = useState("All Corridors");
  const [tableSearch, setTableSearch] = useState("");
  const [highlightedTrainNo, setHighlightedTrainNo] = useState(TRAIN_SCHEDULE[0].trainNo);
  const [detailsOpen, setDetailsOpen] = useState(true);
  const detailsPanelRef = useRef(null);

  const enrichedSchedule = useMemo(() => {
    return TRAIN_SCHEDULE.map((item) => {
      const originObj = INDIAN_CITIES.find((c) => c.name === item.from);
      const destObj = INDIAN_CITIES.find((c) => c.name === item.to);
      const distanceKm = calculateExactRailDistance(originObj, destObj);
      const duration = estimateTravelTime(distanceKm);
      const baseSubtotal = 20 + Math.round(distanceKm * 1.2);
      const fares = {
        "non-ac": Math.round(baseSubtotal * COACH_TYPES["non-ac"].multiplier),
        ac: Math.round(baseSubtotal * COACH_TYPES.ac.multiplier),
        first: Math.round(baseSubtotal * COACH_TYPES.first.multiplier)
      };
      return { ...item, distanceKm, duration, fares };
    });
  }, []);

  const filteredTrains = useMemo(() => {
    const q = tableSearch.trim().toLowerCase();
    return enrichedSchedule.filter((train) => {
      const matchesFilter =
        selectedFilter === "All Corridors" || train.corridorGroup === selectedFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        train.trainNo.toLowerCase().includes(q) ||
        train.trainName.toLowerCase().includes(q) ||
        train.from.toLowerCase().includes(q) ||
        train.to.toLowerCase().includes(q) ||
        train.corridorGroup.toLowerCase().includes(q)
      );
    });
  }, [enrichedSchedule, selectedFilter, tableSearch]);

  const activeTrain = useMemo(() => {
    return (
      filteredTrains.find((t) => t.trainNo === highlightedTrainNo) ||
      filteredTrains[0] ||
      null
    );
  }, [filteredTrains, highlightedTrainNo]);

  const START_HOUR = 5;
  const END_HOUR = 24;
  const SPAN_HOURS = END_HOUR - START_HOUR;
  const TIME_TICKS = [5, 7, 9, 11, 13, 15, 17, 19, 21, 23];
  const LIVE_MARKER_HOUR = 10.6;
  const liveMarkerLeftPct = ((LIVE_MARKER_HOUR - START_HOUR) / SPAN_HOURS) * 100;

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case "BOARDING":
        return "bg-amber-950/90 border-amber-500/50 text-amber-300";
      case "FAST FILLING":
        return "bg-rose-950/90 border-rose-500/50 text-rose-300";
      case "ON TIME":
        return "bg-emerald-950/90 border-emerald-500/50 text-emerald-300";
      default:
        return "bg-cyan-950/90 border-cyan-500/40 text-cyan-300";
    }
  };

  return (
    <section className="rounded-3xl bg-slate-900/90 backdrop-blur-md border border-slate-700/70 shadow-xl overflow-hidden">
      <div className="p-5 md:p-6 border-b border-slate-800/90 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-[11px] font-mono font-bold mb-2">
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            LIVE SCHEDULE & TIMETABLE CHART
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
            Pan-India Express & Metro Timetable
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Inspect the visual departure timeline, station stops, and coach rake details to book in one click.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={tableSearch}
            onChange={(e) => setTableSearch(e.target.value)}
            placeholder="Search train no, name, or city..."
            className="w-full bg-slate-950/80 border border-slate-700 rounded-xl py-2.5 pl-10 pr-8 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
          />
          {tableSearch && (
            <button
              type="button"
              onClick={() => setTableSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="px-5 py-3 bg-slate-950/50 border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto">
        <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-1 shrink-0">
          <Filter className="w-3.5 h-3.5 text-cyan-400" /> Corridor:
        </span>
        {TIMETABLE_FILTERS.map((filter) => {
          const active = selectedFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => {
                playUiSound("click");
                setSelectedFilter(filter);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                active
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(0,242,254,0.2)]"
                  : "bg-slate-900/80 border-slate-700/80 text-slate-400 hover:text-slate-200"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="p-5 border-b border-slate-800/80 bg-slate-950/35">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Visual Departure & Transit Timeline (05:00 – 24:00 IST)
            </h3>
          </div>
          <span className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Live Dispatch Line
          </span>
        </div>

        {filteredTrains.length === 0 ? (
          <div className="py-8 text-center text-sm text-slate-500">
            No scheduled trains match your current filter.
          </div>
        ) : (
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[660px]">
              <div className="grid grid-cols-12 items-center mb-2">
                <div className="col-span-3 text-[11px] font-mono text-slate-500 pr-3">TRAIN / ROUTE</div>
                <div className="col-span-9 relative h-5 flex items-center">
                  {TIME_TICKS.map((hr) => {
                    const leftPct = ((hr - START_HOUR) / SPAN_HOURS) * 100;
                    return (
                      <span
                        key={hr}
                        style={{ left: `${leftPct}%` }}
                        className="absolute -translate-x-1/2 text-[10px] font-mono text-slate-400"
                      >
                        {String(hr).padStart(2, "0")}:00
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="relative space-y-2 pt-1">
                <div className="grid grid-cols-12 pointer-events-none absolute inset-0">
                  <div className="col-span-3" />
                  <div className="col-span-9 relative h-full">
                    {TIME_TICKS.map((hr) => {
                      const leftPct = ((hr - START_HOUR) / SPAN_HOURS) * 100;
                      return (
                        <div
                          key={hr}
                          style={{ left: `${leftPct}%` }}
                          className="absolute top-0 bottom-0 w-px bg-slate-800/80"
                        />
                      );
                    })}
                    <div
                      style={{ left: `${liveMarkerLeftPct}%` }}
                      className="absolute top-0 bottom-0 w-[1.5px] bg-emerald-400/80 shadow-[0_0_10px_#00ff88] z-10"
                    />
                  </div>
                </div>

                {filteredTrains.map((train) => {
                  const leftPct = Math.max(0, ((train.depHour - START_HOUR) / SPAN_HOURS) * 100);
                  const widthPct = Math.max(5, ((train.arrHour - train.depHour) / SPAN_HOURS) * 100);
                  const isSelected = activeTrain?.trainNo === train.trainNo;
                  const barGradient =
                    train.status === "BOARDING"
                      ? "from-amber-400 to-orange-500"
                      : train.status === "FAST FILLING"
                      ? "from-rose-400 to-amber-400"
                      : "from-cyan-400 to-emerald-400";

                  return (
                    <div
                      key={train.trainNo}
                      onMouseEnter={() => setHighlightedTrainNo(train.trainNo)}
                      onClick={() => {
                        playUiSound("click");
                        setHighlightedTrainNo(train.trainNo);
                      }}
                      className={`grid grid-cols-12 items-center py-1.5 px-2 rounded-xl cursor-pointer transition-colors relative z-20 ${
                        isSelected
                          ? "bg-slate-800/90 border border-cyan-500/40"
                          : "hover:bg-slate-800/40 border border-transparent"
                      }`}
                    >
                      <div className="col-span-3 pr-3 truncate">
                        <p className="text-xs font-bold text-slate-100 truncate">
                          <span className="font-mono text-cyan-400 mr-1.5">#{train.trainNo}</span>
                          {train.from} → {train.to}
                        </p>
                      </div>

                      <div className="col-span-9 relative h-6 flex items-center">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.45 }}
                          style={{
                            left: `${leftPct}%`,
                            width: `${widthPct}%`,
                            transformOrigin: "left"
                          }}
                          className={`absolute h-4 rounded-full bg-gradient-to-r ${barGradient} flex items-center justify-between px-2 shadow-[0_0_12px_rgba(0,242,254,0.25)] ${
                            isSelected ? "ring-2 ring-white/80" : "opacity-85"
                          }`}
                        >
                          <span className="text-[9px] font-mono font-black text-slate-950 truncate">
                            {train.depTime}
                          </span>
                          {widthPct > 14 && (
                            <span className="text-[9px] font-mono font-bold text-slate-950/90 truncate">
                              {train.arrTime}
                            </span>
                          )}
                        </motion.div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTrain && (
          <div className="mt-4 pt-4 border-t border-slate-800/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-cyan-500/30 font-mono font-bold text-cyan-300">
                #{activeTrain.trainNo} • {activeTrain.trainName}
              </span>
              <span className="text-slate-300 font-semibold">
                {activeTrain.from} ({activeTrain.depTime}) → {activeTrain.to} ({activeTrain.arrTime})
              </span>
              <span className="text-slate-400 font-mono">• {activeTrain.distanceKm} km</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  playUiSound("click");
                  setDetailsOpen((prev) => !prev);
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/35 font-bold text-xs transition-all flex items-center gap-1.5"
              >
                {detailsOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                {detailsOpen ? "Hide Details" : "Stop Details"}
              </button>
              <button
                type="button"
                onClick={() => onSelectTrain(activeTrain)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-extrabold text-xs tracking-wide transition-all flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" /> Quick Book #{activeTrain.trainNo}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/60 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <th className="py-3.5 px-5">Train No. & Name</th>
              <th className="py-3.5 px-4">Route & Distance</th>
              <th className="py-3.5 px-4">Dep / Arr</th>
              <th className="py-3.5 px-4 hidden md:table-cell">Availability</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70 text-sm">
            {filteredTrains.map((train) => {
              const isHighlighted = activeTrain?.trainNo === train.trainNo;
              return (
                <tr
                  key={train.trainNo}
                  onClick={() => {
                    playUiSound("click");
                    setHighlightedTrainNo(train.trainNo);
                    setDetailsOpen(true);
                  }}
                  className={`cursor-pointer transition-colors ${
                    isHighlighted ? "bg-cyan-950/25" : "hover:bg-slate-800/40"
                  }`}
                >
                  <td className="py-3.5 px-5">
                    <p className="font-bold text-white leading-snug">{train.trainName}</p>
                    <p className="text-[11px] font-mono text-slate-400">
                      #{train.trainNo} • PF {train.platform} • {train.days}
                    </p>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5 font-semibold text-slate-200">
                      <span>{train.from}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{train.to}</span>
                    </div>
                    <p className="text-[11px] font-mono text-cyan-400/90 mt-0.5">
                      {train.distanceKm.toLocaleString()} km • {train.stops.length} Stops
                    </p>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-mono font-bold text-white">
                      {train.depTime} <span className="text-slate-500">→</span> {train.arrTime}
                    </p>
                    <p className="text-[11px] text-slate-400">{train.duration}</p>
                  </td>
                  <td className="py-3.5 px-4 hidden md:table-cell">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-cyan-300">AC: {train.seats.ac}</span>
                      <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-emerald-300">Gen: {train.seats["non-ac"]}</span>
                      <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300">1st: {train.seats.first}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-block px-2.5 py-1 rounded-full border text-[10px] font-mono font-bold ${getStatusBadgeStyle(train.status)}`}>
                      {train.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => onSelectTrain(train)}
                      className="px-4 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-400 text-cyan-300 hover:text-slate-950 border border-cyan-500/40 font-bold text-xs transition-all"
                    >
                      Book
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {activeTrain && detailsOpen && (
          <motion.div
            ref={detailsPanelRef}
            key={activeTrain.trainNo}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t-2 border-cyan-500/35 bg-slate-950/95 overflow-hidden"
          >
            <div className="p-5 md:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <h4 className="text-lg font-black text-white">
                    #{activeTrain.trainNo} {activeTrain.trainName} — Station Stops & Rake
                  </h4>
                  <p className="text-xs text-slate-400">
                    Avg Speed: <span className="text-cyan-300 font-mono font-bold">{activeTrain.avgSpeed} km/h</span> • Punctuality: <span className="text-emerald-300 font-mono font-bold">{activeTrain.punctuality}%</span>
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {["M", "T", "W", "T", "F", "S", "S"].map((dayLetter, idx) => {
                    const runs = activeTrain.runningDays[idx] !== "-";
                    return (
                      <span
                        key={idx}
                        className={`w-6 h-6 rounded text-[10px] font-mono font-bold flex items-center justify-center ${
                          runs
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                            : "bg-slate-900 text-slate-600 border border-slate-800"
                        }`}
                      >
                        {dayLetter}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 rounded-2xl bg-slate-900/80 border border-slate-800 p-4 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-[10px] uppercase text-slate-500">
                        <th className="pb-2 pr-3">Station</th>
                        <th className="pb-2 px-2">Arr</th>
                        <th className="pb-2 px-2">Dep</th>
                        <th className="pb-2 px-2">Halt</th>
                        <th className="pb-2 px-2">PF</th>
                        <th className="pb-2 pl-2 text-right">Dist.</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {activeTrain.stops.map((stop, idx) => (
                        <tr key={`${stop.code}-${idx}`}>
                          <td className="py-2.5 pr-3 font-bold text-slate-100">
                            {stop.station} <span className="text-[10px] font-mono text-slate-400">({stop.code})</span>
                          </td>
                          <td className="py-2.5 px-2 font-mono text-slate-300">{stop.arr}</td>
                          <td className="py-2.5 px-2 font-mono font-bold text-white">{stop.dep}</td>
                          <td className="py-2.5 px-2 font-mono text-amber-300">{stop.halt}</td>
                          <td className="py-2.5 px-2 font-mono text-slate-300">#{stop.platform}</td>
                          <td className="py-2.5 pl-2 text-right font-mono text-cyan-300">{stop.distKm} km</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4">
                    <h5 className="text-xs font-bold uppercase text-slate-300 mb-2.5 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-amber-400" /> Rake Position
                    </h5>
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      {activeTrain.rakeComposition.map((coachCode, idx) => (
                        <span
                          key={`${coachCode}-${idx}`}
                          className="px-2 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-[10px] font-mono font-extrabold text-cyan-300 shrink-0"
                        >
                          {coachCode}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-900/80 border border-cyan-500/30 p-4 space-y-2">
                    <h5 className="text-xs font-bold uppercase text-cyan-300">Book by Coach Class</h5>
                    {[
                      { key: "non-ac", label: "Non-AC Coach", seats: activeTrain.seats["non-ac"], fare: activeTrain.fares["non-ac"] },
                      { key: "ac", label: "Metro AC Coach", seats: activeTrain.seats.ac, fare: activeTrain.fares.ac },
                      { key: "first", label: "First Class / Express AC", seats: activeTrain.seats.first, fare: activeTrain.fares.first }
                    ].map((cls) => (
                      <button
                        key={cls.key}
                        type="button"
                        onClick={() => onSelectTrain({ ...activeTrain, defaultCoach: cls.key })}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-slate-800 hover:border-cyan-400/50 transition-all text-xs"
                      >
                        <span className="font-bold text-white">{cls.label} <span className="text-slate-400 font-mono">({cls.seats} left)</span></span>
                        <span className="font-mono font-black text-cyan-300">₹{cls.fare} →</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// --- 10. Live Train Tracker Simulation Modal Section (Tracks Any Booked Ticket ID!) ---
const LiveTrainTrackerSection = ({ onBookTrackedTrain, bookedTickets = [], initialSearchId = "" }) => {
  const [ticketSearchInput, setTicketSearchInput] = useState(initialSearchId);
  const [trackedTicket, setTrackedTicket] = useState(null);
  const [trackError, setTrackError] = useState("");
  const [selectedTrainNo, setSelectedTrainNo] = useState(LIVE_TRACKED_TRAINS[0].trainNo);
  const [progressMap, setProgressMap] = useState(() =>
    Object.fromEntries(LIVE_TRACKED_TRAINS.map((t) => [t.trainNo, t.initialProgress]))
  );
  const [speedTick, setSpeedTick] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (initialSearchId) {
      setTicketSearchInput(initialSearchId);
      const found = bookedTickets.find(
        (t) => t.id.toUpperCase() === initialSearchId.trim().toUpperCase()
      );
      if (found) {
        setTrackedTicket(found);
        setTrackError("");
      }
    }
  }, [initialSearchId, bookedTickets]);

  const allFleetTrains = useMemo(() => {
    const customList = [];
    for (const tk of bookedTickets) {
      const built = buildTrackedTrainFromTicket(tk);
      if (built && !LIVE_TRACKED_TRAINS.some((base) => base.trainNo === built.trainNo && base.from === built.from && base.to === built.to)) {
        if (!customList.some((c) => c.trainNo === built.trainNo && c.from === built.from && c.to === built.to)) {
          customList.push(built);
        }
      }
    }
    return [...customList, ...LIVE_TRACKED_TRAINS];
  }, [bookedTickets]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setSpeedTick((s) => s + 1);
      setProgressMap((prev) => {
        const next = { ...prev };
        for (const tr of allFleetTrains) {
          const key = `${tr.trainNo}-${tr.from}-${tr.to}`;
          const cur = next[key] ?? tr.initialProgress;
          next[key] = cur >= 98.5 ? tr.initialProgress : +(cur + 0.35).toFixed(2);
        }
        return next;
      });
    }, 1200);
    return () => clearInterval(interval);
  }, [isPaused, allFleetTrains]);

  const handleTrackByTicketId = (rawQuery) => {
    const q = (rawQuery !== undefined ? rawQuery : ticketSearchInput).trim().toUpperCase();
    const digitsOnly = q.replace(/\D/g, '').slice(-10);
    playUiSound("click");
    if (!q) {
      setTrackError("Enter your booked Ticket ID (e.g. MTR-9901-ACTIVE) or Train No.");
      return;
    }

    const matchedTicket = bookedTickets.find(
      (t) =>
        t.id.toUpperCase() === q ||
        (t.trainNo && t.trainNo.toUpperCase() === q) ||
        (digitsOnly.length === 10 && t.phone && t.phone.replace(/\D/g, '').endsWith(digitsOnly))
    );

    if (matchedTicket) {
      setTrackedTicket(matchedTicket);
      setTrackError("");
      setSelectedTrainNo(`${matchedTicket.trainNo}-${matchedTicket.from}-${matchedTicket.to}`);
      playUiSound("success");
      return;
    }

    const matchedFleet = allFleetTrains.find(
      (tr) => tr.trainNo.toUpperCase() === q
    );
    if (matchedFleet) {
      setTrackedTicket(null);
      setTrackError("");
      setSelectedTrainNo(`${matchedFleet.trainNo}-${matchedFleet.from}-${matchedFleet.to}`);
      playUiSound("success");
      return;
    }

    setTrackedTicket(null);
    setTrackError(`No active booking or train found for "${q}". Select one of your saved tickets below.`);
  };

  const activeTrain = useMemo(() => {
    if (trackedTicket) {
      return buildTrackedTrainFromTicket(trackedTicket);
    }
    return (
      allFleetTrains.find((t) => `${t.trainNo}-${t.from}-${t.to}` === selectedTrainNo || t.trainNo === selectedTrainNo) ||
      allFleetTrains[0]
    );
  }, [trackedTicket, allFleetTrains, selectedTrainNo]);

  const originCity = useMemo(() => INDIAN_CITIES.find((c) => c.name === activeTrain.from), [activeTrain.from]);
  const destCity = useMemo(() => INDIAN_CITIES.find((c) => c.name === activeTrain.to), [activeTrain.to]);
  const totalDistanceKm = useMemo(
    () => trackedTicket?.distanceKm || calculateExactRailDistance(originCity, destCity) || 450,
    [trackedTicket, originCity, destCity]
  );

  const progressKey = `${activeTrain.trainNo}-${activeTrain.from}-${activeTrain.to}`;
  const currentPct = progressMap[progressKey] ?? activeTrain.initialProgress;
  const coveredKm = Math.round((totalDistanceKm * currentPct) / 100);
  const remainingKm = Math.max(0, totalDistanceKm - coveredKm);

  const nextStationInfo = useMemo(() => {
    const upcoming =
      activeTrain.stations.find((st) => st.pct > currentPct) ||
      activeTrain.stations[activeTrain.stations.length - 1];
    const prevSt =
      [...activeTrain.stations].reverse().find((st) => st.pct <= currentPct) ||
      activeTrain.stations[0];
    const pctDelta = Math.max(0.2, upcoming.pct - currentPct);
    const distToNextKm = Math.max(1, Math.round((totalDistanceKm * pctDelta) / 100));
    const isApproaching = pctDelta <= 6.5;
    return { upcoming, prevSt, pctDelta, distToNextKm, isApproaching };
  }, [activeTrain, currentPct, totalDistanceKm]);

  const liveSpeedKmh = useMemo(() => {
    const jitter = Math.round(Math.sin(speedTick * 1.4 + activeTrain.baseSpeed) * 4);
    if (nextStationInfo.isApproaching) {
      return Math.max(48, Math.round(activeTrain.baseSpeed * 0.56) + jitter);
    }
    return activeTrain.baseSpeed + jitter;
  }, [speedTick, activeTrain.baseSpeed, nextStationInfo.isApproaching]);

  const etaMinutes = Math.max(1, Math.round((nextStationInfo.distToNextKm / Math.max(40, liveSpeedKmh)) * 60));

  const liveCoords = useMemo(() => {
    if (!originCity || !destCity) return { lat: 25.43, lon: 81.84 };
    const ratio = currentPct / 100;
    return {
      lat: originCity.lat + (destCity.lat - originCity.lat) * ratio,
      lon: originCity.lon + (destCity.lon - originCity.lon) * ratio
    };
  }, [originCity, destCity, currentPct]);

  return (
    <div className="space-y-6">
      {/* Track By Booked Ticket ID Search Bar */}
      <div className="p-4 rounded-2xl bg-slate-950/90 border border-cyan-500/35 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
            <Ticket className="w-3.5 h-3.5 text-cyan-400" /> Track Your Booked Train via Ticket ID / PNR
          </label>
          <span className="text-[11px] font-mono text-emerald-400">
            {bookedTickets.length} Saved Booking(s)
          </span>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={ticketSearchInput}
            onChange={(e) => setTicketSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleTrackByTicketId()}
            placeholder="Enter Ticket ID (e.g. MTR-4821-X) or Train No..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-mono uppercase"
          />
          <button
            type="button"
            onClick={() => handleTrackByTicketId()}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-extrabold text-xs tracking-wide hover:from-cyan-300 hover:to-emerald-300 transition-all shrink-0"
          >
            Track Ticket
          </button>
        </div>

        {/* One-Click Saved Booked Ticket Chips */}
        {bookedTickets.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="text-[11px] text-slate-400">Your Booked Tickets:</span>
            {bookedTickets.map((tk) => {
              const isTrackingThis = trackedTicket?.id === tk.id;
              return (
                <button
                  key={tk.id}
                  type="button"
                  onClick={() => {
                    setTicketSearchInput(tk.id);
                    handleTrackByTicketId(tk.id);
                  }}
                  className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border transition-all flex items-center gap-1.5 ${
                    isTrackingThis
                      ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold"
                      : "bg-slate-900 border-slate-700 text-cyan-300 hover:border-cyan-400"
                  }`}
                >
                  <span>{tk.id}</span>
                  <span className="text-slate-400">({tk.from}→{tk.to})</span>
                </button>
              );
            })}
          </div>
        )}

        {trackError && (
          <p className="text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 px-3 py-2 rounded-xl">
            {trackError}
          </p>
        )}

        {trackedTicket && (
          <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/40 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div>
              <span className="text-emerald-300 font-bold">
                Tracking Ticket {trackedTicket.id}
              </span>
              <span className="text-slate-300 ml-2">
                • Passenger: <strong>{trackedTicket.passengerDetails?.[0]?.name || "Confirmed Traveller"}</strong>
              </span>
            </div>
            <span className="font-mono text-cyan-300 font-bold">
              Seat {trackedTicket.seat} • PF {trackedTicket.platform}
            </span>
          </div>
        )}
      </div>

      {/* Fleet Selector */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" /> Active Fleet & Booked Corridors
          </span>
          <button
            type="button"
            onClick={() => {
              playUiSound("click");
              setIsPaused((p) => !p);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-cyan-300 hover:border-cyan-400 transition-colors"
          >
            {isPaused ? "▶ Resume GPS Feed" : "⏸ Pause Feed"}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {allFleetTrains.map((tr) => {
            const trKey = `${tr.trainNo}-${tr.from}-${tr.to}`;
            const isSelected = progressKey === trKey;
            const trPct = Math.round(progressMap[trKey] ?? tr.initialProgress);
            return (
              <button
                key={trKey}
                type="button"
                onClick={() => {
                  playUiSound("click");
                  setTrackedTicket(tr.linkedTicket || null);
                  setTrackError("");
                  setSelectedTrainNo(trKey);
                }}
                className={`text-left p-3 rounded-2xl border transition-all ${
                  isSelected
                    ? "bg-cyan-950/60 border-cyan-400 shadow-[0_0_20px_rgba(0,242,254,0.18)]"
                    : "bg-slate-800/50 border-slate-700/80 hover:border-slate-500"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                  <span className={isSelected ? "text-cyan-300 font-bold" : "text-slate-400"}>
                    #{tr.trainNo} {tr.linkedTicket ? "• YOUR BOOKING" : ""}
                  </span>
                  <span className="text-emerald-400 font-bold">{trPct}%</span>
                </div>
                <p className="text-xs font-bold text-white truncate">{tr.trainName}</p>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">{tr.from} → {tr.to}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Platform Arrival Alert */}
      <div
        className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          nextStationInfo.isApproaching
            ? "bg-amber-950/70 border-amber-400/60 shadow-[0_0_25px_rgba(255,183,0,0.16)]"
            : "bg-emerald-950/50 border-emerald-500/40"
        }`}
      >
        <div className="flex items-start sm:items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              nextStationInfo.isApproaching
                ? "bg-amber-500/20 text-amber-300 animate-bounce"
                : "bg-emerald-500/20 text-emerald-300"
            }`}
          >
            <BellRing className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded ${
                  nextStationInfo.isApproaching
                    ? "bg-amber-400 text-slate-950"
                    : "bg-emerald-400 text-slate-950"
                }`}
              >
                {nextStationInfo.isApproaching ? "PLATFORM ARRIVAL ALERT" : "CRUISING ON SCHEDULE"}
              </span>
              <span className="text-xs font-mono text-slate-300">
                ETA {etaMinutes} MIN ({nextStationInfo.distToNextKm} km)
              </span>
            </div>
            <p className="text-sm font-bold text-white mt-1">
              {nextStationInfo.isApproaching
                ? `APPROACHING ${nextStationInfo.upcoming.name.toUpperCase()} PLATFORM ${nextStationInfo.upcoming.platform} • DOORS OPEN ${activeTrain.doorSide}`
                : `Next Stop: ${nextStationInfo.upcoming.name} (${nextStationInfo.upcoming.code}) • Platform ${nextStationInfo.upcoming.platform} • Doors ${activeTrain.doorSide}`}
            </p>
          </div>
        </div>
      </div>

      {/* Telemetry HUD */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-cyan-500/30">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
            <Gauge className="w-3.5 h-3.5 text-cyan-400" /> Live Speed
          </div>
          <p className="text-xl font-black font-mono text-cyan-300">
            {liveSpeedKmh} <span className="text-xs font-normal text-slate-400">km/h</span>
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-emerald-500/30">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
            <Navigation className="w-3.5 h-3.5 text-emerald-400" /> Covered
          </div>
          <p className="text-xl font-black font-mono text-emerald-300">
            {coveredKm} <span className="text-xs font-normal text-slate-400">/ {totalDistanceKm} km</span>
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-amber-500/30">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> Remaining
          </div>
          <p className="text-xl font-black font-mono text-amber-300">
            {remainingKm} <span className="text-xs font-normal text-slate-400">km left</span>
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-700">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
            <Users className="w-3.5 h-3.5 text-cyan-400" /> Status / Seat
          </div>
          <p className="text-sm font-bold text-white mt-1 truncate">{activeTrain.crowdLevel}</p>
        </div>
      </div>

      {/* Segmented Inter-Station Progress Track */}
      <div className="p-5 md:p-6 rounded-2xl bg-slate-950/90 border border-cyan-500/30 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Live Inter-Station Telemetry Track
            </h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Last Departed: <span className="text-white font-semibold">{nextStationInfo.prevSt.name}</span> • GPS:{" "}
              <span className="font-mono text-cyan-400">
                {liveCoords.lat.toFixed(3)}°N, {liveCoords.lon.toFixed(3)}°E
              </span>
            </p>
          </div>
          <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-300">
            {currentPct.toFixed(1)}% COMPLETE
          </span>
        </div>

        <div className="pt-8 pb-6 px-2">
          <div className="relative h-3 bg-slate-800 rounded-full border border-slate-700/80">
            <motion.div
              animate={{ width: `${currentPct}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute left-0 top-0 bottom-0 rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-400 shadow-[0_0_16px_rgba(0,242,254,0.45)]"
            />

            {activeTrain.stations.map((st, i) => {
              const passed = currentPct >= st.pct;
              return (
                <div
                  key={`${st.code}-${i}`}
                  style={{ left: `${st.pct}%` }}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
                >
                  <div
                    className={`w-4 h-4 rounded-full border-2 transition-colors ${
                      passed
                        ? "bg-emerald-400 border-slate-950 shadow-[0_0_10px_#00ff88]"
                        : "bg-slate-900 border-slate-500"
                    }`}
                  />
                  <div className="mt-3 text-center whitespace-nowrap">
                    <p className={`text-[10px] font-bold ${passed ? "text-white" : "text-slate-400"}`}>{st.name}</p>
                    <p className="text-[9px] font-mono text-slate-500">PF {st.platform}</p>
                  </div>
                </div>
              );
            })}

            <motion.div
              animate={{ left: `${currentPct}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
            >
              <div className="mb-2 px-2 py-0.5 rounded-md bg-cyan-400 text-slate-950 font-mono font-black text-[10px] whitespace-nowrap shadow-[0_0_15px_#00f2fe]">
                🚆 {liveSpeedKmh} km/h
              </div>
              <div className="w-7 h-7 rounded-full bg-slate-950 border-2 border-cyan-300 flex items-center justify-center shadow-[0_0_20px_#00f2fe]">
                <Train className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <p className="text-xs text-slate-400">
          Want to book another seat on <span className="text-white font-semibold">#{activeTrain.trainNo} {activeTrain.trainName}</span>?
        </p>
        <button
          type="button"
          onClick={() => onBookTrackedTrain(activeTrain)}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-extrabold text-xs tracking-wide transition-all flex items-center justify-center gap-2"
        >
          <Ticket className="w-4 h-4" /> Book This Train ({activeTrain.from} → {activeTrain.to})
        </button>
      </div>
    </div>
  );
};

// --- 11. Main Application Component ---
function MetroConnectMain() {
  const [activeModal, setActiveModal] = useState(null); // 'book' | 'timetable' | 'tracker' | 'status' | 'wallet' | 'install' | 'complaint'
  const [toast, setToast] = useState(null);
  const [heroTickerTick, setHeroTickerTick] = useState(0);
  const [trackerInitialId, setTrackerInitialId] = useState("");

  // Complaint Box State
  const [complaintData, setComplaintData] = useState({
    name: '',
    ticketOrTrain: '',
    category: 'Cleanliness & Coach Hygiene',
    message: ''
  });
  const [complaintSubmitted, setComplaintSubmitted] = useState(false);
  const [submittedComplaints, setSubmittedComplaints] = useState([]);

  // PWA & Offline State
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [swStatus, setSwStatus] = useState('vault-ready');
  const [scannerBoost, setScannerBoost] = useState(false);
  const [selectedWalletId, setSelectedWalletId] = useState(INITIAL_SAMPLE_TICKET.id);
  const [copiedFile, setCopiedFile] = useState(null);
  const [modalOrigin, setModalOrigin] = useState(null);

  useEffect(() => {
    const t = setInterval(() => setHeroTickerTick((v) => v + 1), 1500);
    return () => clearInterval(t);
  }, []);

  const previewSpeed = 132 + Math.round(Math.sin(heroTickerTick) * 3);
  const previewPct = 62 + ((heroTickerTick % 12) * 0.4);

  // Offline Gate Vault persisted in localStorage
  const [bookedTickets, setBookedTickets] = useState(() => {
    try {
      const saved = window.localStorage.getItem(OFFLINE_VAULT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback
    }
    return [INITIAL_SAMPLE_TICKET];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(OFFLINE_VAULT_KEY, JSON.stringify(bookedTickets));
      if (typeof window !== 'undefined' && 'caches' in window) {
        window.caches.open('metroconnect-offline-tickets-v2').then((cache) => {
          cache.put(
            '/offline-tickets.json',
            new Response(JSON.stringify(bookedTickets), {
              headers: { 'Content-Type': 'application/json' }
            })
          );
        }).catch(() => {});
      }
    } catch {
      // Ignore sandbox storage restrictions
    }
  }, [bookedTickets]);

  // Safe PWA Manifest & Service Worker Setup
  useEffect(() => {
    let manifestUrl = null;
    let swUrl = null;

    try {
      const manifestBlob = new Blob([JSON.stringify(PWA_MANIFEST_OBJECT)], {
        type: 'application/manifest+json'
      });
      manifestUrl = URL.createObjectURL(manifestBlob);

      let manifestLink = document.querySelector('link[rel="manifest"]');
      if (!manifestLink) {
        manifestLink = document.createElement('link');
        manifestLink.rel = 'manifest';
        document.head.appendChild(manifestLink);
      }
      manifestLink.href = manifestUrl;

      const ensureMeta = (name, content) => {
        let tag = document.querySelector(`meta[name="${name}"]`);
        if (!tag) {
          tag = document.createElement('meta');
          tag.name = name;
          document.head.appendChild(tag);
        }
        tag.content = content;
      };

      ensureMeta('theme-color', '#0d1117');
      ensureMeta('apple-mobile-web-app-capable', 'yes');
      ensureMeta('mobile-web-app-capable', 'yes');
      ensureMeta('apple-mobile-web-app-status-bar-style', 'black-translucent');
      ensureMeta('apple-mobile-web-app-title', 'MetroConnect');

      let appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
      if (!appleIcon) {
        appleIcon = document.createElement('link');
        appleIcon.rel = 'apple-touch-icon';
        document.head.appendChild(appleIcon);
      }
      appleIcon.href = PWA_ICON_DATA_URL;
    } catch {
      // Ignore DOM/Blob restrictions
    }

    try {
      if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        const swBlob = new Blob([PWA_SERVICE_WORKER_CODE], { type: 'application/javascript' });
        swUrl = URL.createObjectURL(swBlob);
        navigator.serviceWorker
          .register(swUrl)
          .then(() => setSwStatus('active'))
          .catch(() => setSwStatus('vault-ready'));
      }
    } catch {
      setSwStatus('vault-ready');
    }

    const handleOnline = () => {
      setIsOnline(true);
      setToast({ message: 'Back online • Live schedules & telemetry synced', type: 'success' });
    };
    const handleOffline = () => {
      setIsOnline(false);
      setToast({ message: 'Offline Mode • Cached QR Gate Passes ready!', type: 'info' });
    };
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setToast({ message: 'MetroConnect installed to Home Screen!', type: 'success' });
    };

    try {
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
        setIsInstalled(true);
      }
    } catch {
      // Ignore
    }

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      try {
        if (manifestUrl) URL.revokeObjectURL(manifestUrl);
        if (swUrl) URL.revokeObjectURL(swUrl);
      } catch {
        // Ignore
      }
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleTriggerInstall = async () => {
    playUiSound('click');
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setIsInstalled(true);
          showToast('Installing MetroConnect PWA...', 'success');
        }
      } catch {
        setActiveModal('install');
      }
      setDeferredPrompt(null);
    } else {
      setActiveModal('install');
    }
  };

  const handleCopyPwaSnippet = (key, text) => {
    playUiSound('click');
    try {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
    } catch {
      // Ignore
    }
    setCopiedFile(key);
    showToast(`${key} copied to clipboard!`, 'success');
    setTimeout(() => setCopiedFile(null), 2200);
  };

  // Booking State (Includes UPI Provider + Messenger/Email OTP Verification)
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    from: '',
    to: '',
    phone: '',
    email: '',
    coach: 'ac',
    passengers: { adults: 1, children: 0 },
    passengerDetails: [{ name: '', age: '', gender: 'M', type: 'Adult', idTag: '' }],
    trainNo: '',
    trainName: '',
    depTime: '',
    platform: '',
    upiProvider: 'gpay',
    upiId: ''
  });

  // OTP Verification State
  const [otpChannel, setOtpChannel] = useState('messenger'); // 'messenger' | 'email'
  const [otpRecipient, setOtpRecipient] = useState('');
  const [generatedOtpCode, setGeneratedOtpCode] = useState('');
  const [enteredOtpCode, setEnteredOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpResendTimer, setOtpResendTimer] = useState(0);

  const [isProcessing, setIsProcessing] = useState(false);
  const [generatedTicket, setGeneratedTicket] = useState(null);
  const [passCountdown, setPassCountdown] = useState(3600);

  // Status Lookup State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusResult, setStatusResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  // Interactive AFC Gate Scanner Simulation State
  const [isScanningGate, setIsScanningGate] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  const showToast = (msg, type = 'info') => setToast({ message: msg, type });

  // OTP Resend Countdown
  useEffect(() => {
    if (otpResendTimer <= 0) return;
    const t = setInterval(() => setOtpResendTimer((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [otpResendTimer]);

  // Keep passengerDetails array synchronized with adults + children counts
  useEffect(() => {
    const { adults, children } = bookingData.passengers;
    setBookingData((prev) => {
      const existingAdults = prev.passengerDetails.filter((p) => p.type === 'Adult');
      const existingChildren = prev.passengerDetails.filter((p) => p.type === 'Child');

      const nextAdults = Array.from({ length: adults }, (_, idx) => (
        existingAdults[idx] || { name: '', age: '', gender: 'M', type: 'Adult', idTag: '' }
      ));
      const nextChildren = Array.from({ length: children }, (_, idx) => (
        existingChildren[idx] || { name: '', age: '', gender: 'M', type: 'Child', idTag: '' }
      ));

      const combined = [...nextAdults, ...nextChildren];
      const isSameLength = combined.length === prev.passengerDetails.length;
      const isSameTypes = isSameLength && combined.every((item, i) => item.type === prev.passengerDetails[i]?.type);
      if (isSameTypes) return prev;

      return { ...prev, passengerDetails: combined };
    });
  }, [bookingData.passengers]);

  const updatePassengerField = (index, field, value) => {
    setBookingData((prev) => {
      const updated = prev.passengerDetails.map((pax, idx) =>
        idx === index ? { ...pax, [field]: value } : pax
      );
      return { ...prev, passengerDetails: updated };
    });
  };

  const resetOtpState = () => {
    setGeneratedOtpCode('');
    setEnteredOtpCode('');
    setOtpSent(false);
    setOtpVerified(false);
    setOtpResendTimer(0);
  };

  const closeModals = () => {
    playUiSound('click');
    setActiveModal(null);
    setStep(1);
    setBookingData({
      from: '',
      to: '',
      phone: '',
      email: '',
      coach: 'ac',
      passengers: { adults: 1, children: 0 },
      passengerDetails: [{ name: '', age: '', gender: 'M', type: 'Adult', idTag: '' }],
      trainNo: '',
      trainName: '',
      depTime: '',
      platform: '',
      upiProvider: 'gpay',
      upiId: ''
    });
    resetOtpState();
    setGeneratedTicket(null);
    setStatusResult(null);
    setSearchQuery('');
    setIsScanningGate(false);
    setScanResult(null);
    setComplaintSubmitted(false);
    setComplaintData({
      name: '',
      ticketOrTrain: '',
      category: 'Cleanliness & Coach Hygiene',
      message: ''
    });
    setModalOrigin(null);
    setTrackerInitialId("");
  };

  const handleComplaintSubmit = (e) => {
    e.preventDefault();
    playUiSound('click');
    if (!complaintData.message.trim() || complaintData.message.trim().length < 4) {
      return showToast('Please describe your complaint or feedback first.', 'error');
    }
    const newEntry = {
      id: `CMP-${Math.floor(1000 + Math.random() * 9000)}`,
      name: complaintData.name.trim() || 'Passenger',
      ticketOrTrain: complaintData.ticketOrTrain.trim().toUpperCase() || 'General Service',
      category: complaintData.category,
      message: complaintData.message.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setSubmittedComplaints((prev) => [newEntry, ...prev]);
    setComplaintSubmitted(true);
    playUiSound('success');
    showToast('sorry! i will surely try to improve it .Thank You! for your feedback', 'success');
  };

  const handleModalBack = () => {
    playUiSound('click');
    if (activeModal === 'book') {
      if (step > 1 && step < 5) {
        setStep((s) => s - 1);
        return;
      }
      if (step === 5) {
        setStep(4);
        return;
      }
      if (modalOrigin === 'timetable' || modalOrigin === 'tracker') {
        const target = modalOrigin;
        setModalOrigin(null);
        setActiveModal(target);
        return;
      }
    }
    if (activeModal === 'wallet' && modalOrigin === 'book' && generatedTicket) {
      setModalOrigin(null);
      setActiveModal('book');
      setStep(5);
      return;
    }
    if (activeModal === 'tracker' && modalOrigin === 'book' && generatedTicket) {
      setModalOrigin(null);
      setActiveModal('book');
      setStep(5);
      return;
    }
    closeModals();
  };

  useEffect(() => {
    if (step !== 5 || !generatedTicket) return;
    setPassCountdown(3600);
    const interval = setInterval(() => {
      setPassCountdown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [step, generatedTicket]);

  const formatCountdown = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const originCityObj = useMemo(() => INDIAN_CITIES.find(c => c.name === bookingData.from), [bookingData.from]);
  const destCityObj = useMemo(() => INDIAN_CITIES.find(c => c.name === bookingData.to), [bookingData.to]);

  const exactDistanceKm = useMemo(
    () => calculateExactRailDistance(originCityObj, destCityObj),
    [originCityObj, destCityObj]
  );

  const estimatedTime = useMemo(() => estimateTravelTime(exactDistanceKm), [exactDistanceKm]);

  const fareBreakdown = useMemo(() => {
    if (!exactDistanceKm) {
      return { baseTicket: 0, distanceCharge: 0, subtotal: 0, classAdjustment: 0, total: 0 };
    }
    const paxCount = bookingData.passengers.adults + bookingData.passengers.children * 0.5;
    const baseTicket = Math.round(20 * paxCount);
    const distanceCharge = Math.round(exactDistanceKm * 1.2 * paxCount);
    const subtotal = baseTicket + distanceCharge;
    const multiplier = COACH_TYPES[bookingData.coach].multiplier;
    const total = Math.round(subtotal * multiplier);
    const classAdjustment = total - subtotal;
    return { baseTicket, distanceCharge, subtotal, classAdjustment, total };
  }, [exactDistanceKm, bookingData.coach, bookingData.passengers]);

  const handleSwapStations = () => {
    playUiSound('click');
    setBookingData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from,
      trainNo: '',
      trainName: '',
      depTime: ''
    }));
  };

  const handleSelectScheduledTrain = (train) => {
    playUiSound('click');
    const prevSource = activeModal === 'timetable' || activeModal === 'tracker' ? activeModal : null;
    setModalOrigin(prevSource);
    setBookingData({
      from: train.from,
      to: train.to,
      phone: '',
      email: '',
      coach: train.defaultCoach || 'ac',
      passengers: { adults: 1, children: 0 },
      passengerDetails: [{ name: '', age: '', gender: 'M', type: 'Adult', idTag: '' }],
      trainNo: train.trainNo,
      trainName: train.trainName,
      depTime: train.depTime || '10:30',
      platform: train.platform || '2',
      upiProvider: 'gpay',
      upiId: ''
    });
    resetOtpState();
    setGeneratedTicket(null);
    setStep(1);
    setActiveModal('book');
    showToast(`Selected #${train.trainNo} ${train.trainName}`, 'info');
  };

  const handleBookNext = () => {
    playUiSound('click');
    if (step === 1 && (!bookingData.from || !bookingData.to)) {
      return showToast('Please select both Origin and Destination cities.', 'error');
    }
    if (step === 1 && bookingData.from === bookingData.to) {
      return showToast('Origin and Destination cannot be the same city.', 'error');
    }
    if (step === 3) {
      for (let i = 0; i < bookingData.passengerDetails.length; i++) {
        const pax = bookingData.passengerDetails[i];
        if (!pax.name || pax.name.trim().length < 2) {
          return showToast(`Please enter full name for Passenger ${i + 1} (${pax.type}).`, 'error');
        }
        if (pax.age && (Number(pax.age) < 1 || Number(pax.age) > 120)) {
          return showToast(`Please enter a valid age for ${pax.name.trim()}.`, 'error');
        }
      }
      if (bookingData.phone && bookingData.phone.trim().length !== 10) {
        return showToast('Please enter a valid 10-digit mobile number or leave it blank.', 'error');
      }
      if (otpChannel === 'messenger' && bookingData.phone) {
        setOtpRecipient(bookingData.phone);
      } else if (otpChannel === 'email' && bookingData.email) {
        setOtpRecipient(bookingData.email);
      }
    }
    setStep(s => s + 1);
  };

  // --- Send OTP via Messenger/SMS or Email ---
  const handleSendOtp = () => {
    playUiSound('click');
    const target = otpRecipient.trim();
    if (otpChannel === 'messenger') {
      const digits = target.replace(/\D/g, '');
      if (digits.length !== 10) {
        return showToast('Enter a valid 10-digit Messenger / Mobile number for OTP.', 'error');
      }
      setBookingData((prev) => ({ ...prev, phone: digits }));
    } else {
      if (!target.includes('@') || !target.includes('.')) {
        return showToast('Enter a valid Email address (e.g. name@gmail.com) for OTP.', 'error');
      }
      setBookingData((prev) => ({ ...prev, email: target }));
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtpCode(code);
    setEnteredOtpCode('');
    setOtpSent(true);
    setOtpVerified(false);
    setOtpResendTimer(30);
    playUiSound('success');
    showToast(
      `OTP ${code} sent via ${otpChannel === 'messenger' ? 'Messenger / SMS' : 'Email'} to ${target}!`,
      'success'
    );
  };

  const handleVerifyOtp = () => {
    playUiSound('click');
    if (!otpSent || !generatedOtpCode) {
      return showToast('Please request an OTP first.', 'error');
    }
    if (enteredOtpCode.trim() !== generatedOtpCode) {
      return showToast('Invalid 6-digit OTP. Please check the code sent to your Messenger/Email.', 'error');
    }
    setOtpVerified(true);
    playUiSound('success');
    showToast('OTP Verified! You can now complete UPI payment & generate your ticket.', 'success');
  };

  // --- UPI Payment + Ticket Generation (Requires OTP Verification First) ---
  const handlePayment = () => {
    playUiSound('click');
    if (!otpVerified) {
      return showToast('Please verify your Messenger or Email OTP first before generating the ticket!', 'error');
    }

    const selectedUpi = UPI_PROVIDERS.find((u) => u.id === bookingData.upiProvider) || UPI_PROVIDERS[1];

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const ticketId = `MTR-${Math.floor(1000 + Math.random() * 9000)}-X`;
      const coachPrefix = bookingData.coach === 'first' ? 'E1' : bookingData.coach === 'ac' ? 'A2' : 'G4';
      const baseSeatNum = Math.floor(1 + Math.random() * 36);
      const assignedPassengers = bookingData.passengerDetails.map((pax, idx) => ({
        ...pax,
        name: pax.name.trim(),
        age: pax.age ? String(pax.age).trim() : (pax.type === 'Child' ? '8' : '28'),
        idTag: pax.idTag ? pax.idTag.trim().toUpperCase() : '',
        seat: `${coachPrefix}-${String(baseSeatNum + idx).padStart(2, '0')}`
      }));
      const seatSummary = assignedPassengers.map((p) => p.seat).join(', ');
      const resolvedTime = bookingData.depTime || new Date(Date.now() + 2700000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const resolvedPlatform = bookingData.platform || String(Math.floor(1 + Math.random() * 8));
      const resolvedPhone =
        otpChannel === 'messenger'
          ? otpRecipient.replace(/\D/g, '')
          : bookingData.phone.trim() || "9876543210";
      const resolvedEmail =
        otpChannel === 'email'
          ? otpRecipient.trim()
          : bookingData.email.trim() || "";

      const newTicket = {
        id: ticketId,
        phone: resolvedPhone,
        email: resolvedEmail,
        verifiedVia: otpChannel === 'messenger' ? `Messenger (${otpRecipient})` : `Email (${otpRecipient})`,
        paymentMethod: `${selectedUpi.name} (${bookingData.upiId.trim() || `passenger${selectedUpi.handle}`})`,
        upiTxnId: `UPI-${Math.floor(100000000000 + Math.random() * 900000000000)}`,
        from: bookingData.from,
        to: bookingData.to,
        trainNo: bookingData.trainNo || `MC-${Math.floor(100 + Math.random() * 899)}`,
        trainName: bookingData.trainName || `${bookingData.from}–${bookingData.to} Express`,
        distanceKm: exactDistanceKm,
        corridor: originCityObj?.corridor || "Pan-India Express",
        coach: bookingData.coach,
        passengers: { ...bookingData.passengers },
        passengerDetails: assignedPassengers,
        status: "CONFIRMED",
        seat: seatSummary,
        platform: resolvedPlatform,
        departure: resolvedTime + " Today",
        amount: fareBreakdown.total,
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        time: resolvedTime
      };

      setGeneratedTicket(newTicket);
      setBookedTickets(prev => [newTicket, ...prev]);
      setSelectedWalletId(ticketId);
      setModalOrigin('book');
      setStep(5);
      playUiSound('success');
      showToast(`Paid via ${selectedUpi.name}! Ticket ${ticketId} saved & ready to track!`, 'success');
    }, 1500);
  };

  const handleDownloadPass = () => {
    if (!generatedTicket) return;
    playUiSound('success');
    const paxManifestLines = (generatedTicket.passengerDetails && generatedTicket.passengerDetails.length > 0)
      ? generatedTicket.passengerDetails.map(
          (p, idx) =>
            `  ${idx + 1}. ${p.name} (${p.type}, ${p.age}y/${p.gender}) -> Seat ${p.seat}${p.idTag ? ` [${p.idTag}]` : ''}`
        )
      : [`  1. Primary Passenger -> Seat ${generatedTicket.seat}`];

    const passText = [
      "=========================================",
      "       METRO CONNECT INDIA - E-PASS      ",
      "=========================================",
      `Ticket ID   : ${generatedTicket.id}`,
      `Status      : ${generatedTicket.status}`,
      `Train       : #${generatedTicket.trainNo} (${generatedTicket.trainName})`,
      `Route       : ${generatedTicket.from} -> ${generatedTicket.to}`,
      `Distance    : ${generatedTicket.distanceKm} km (${generatedTicket.corridor})`,
      `Coach Class : ${COACH_TYPES[generatedTicket.coach].label}`,
      `Seat / Coach: ${generatedTicket.seat} | Platform: ${generatedTicket.platform}`,
      `Paid Via    : ${generatedTicket.paymentMethod || 'UPI Instant'}`,
      `UPI Ref ID  : ${generatedTicket.upiTxnId || 'UPI-VERIFIED'}`,
      `OTP Verified: ${generatedTicket.verifiedVia || 'Verified'}`,
      "-----------------------------------------",
      "PASSENGER MANIFEST:",
      ...paxManifestLines,
      "-----------------------------------------",
      `Total Paid  : INR ${generatedTicket.amount}`,
      `Departure   : ${generatedTicket.departure}`,
      "=========================================",
      "Scan QR Code at Smart AFC Entry Gates"
    ].join("\n");

    try {
      const blob = new Blob([passText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${generatedTicket.id}-BoardingPass.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Fallback
    }
    showToast("Digital Boarding Pass downloaded & cached offline!", "success");
  };

  const handleStatusSearch = (directQuery) => {
    playUiSound('click');
    const q = (directQuery !== undefined ? directQuery : searchQuery).trim().toUpperCase();
    const digitsOnly = q.replace(/\D/g, '').slice(-10);
    if (!q) return showToast('Enter a Ticket ID, Email, or Phone Number', 'error');
    setIsSearching(true);

    setTimeout(() => {
      setIsSearching(false);
      const found = bookedTickets.find(
        t =>
          t.id.toUpperCase() === q ||
          (t.email && t.email.toUpperCase() === q) ||
          (digitsOnly.length === 10 && t.phone && t.phone.replace(/\D/g, '').endsWith(digitsOnly))
      );
      if (found) {
        setStatusResult(found);
        playUiSound('success');
        showToast('Ticket found!', 'success');
      } else {
        setStatusResult(null);
        showToast('Ticket not found. Click one of your saved Ticket IDs below!', 'error');
      }
    }, 450);
  };

  const handleSimulateGateScan = (ticket) => {
    if (!ticket || isScanningGate) return;
    playUiSound('click');
    setIsScanningGate(true);
    setScanResult(null);
    setTimeout(() => {
      setIsScanningGate(false);
      const gateNo = `AFC-G0${Math.floor(1 + Math.random() * 6)}`;
      const paxCount =
        ticket.passengerDetails?.length ||
        (ticket.passengers ? ticket.passengers.adults + ticket.passengers.children : 1);
      setScanResult({
        ticketId: ticket.id,
        gateNo,
        paxCount,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      });
      playUiSound('success');
      showToast(`Gate ${gateNo} Unlocked • QR & Code-128 Verified!`, 'success');
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden">
      {/* Ambient Neon Radial Glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/15 blur-[130px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none" />

      <main className="max-w-5xl mx-auto px-4 py-6 md:py-10 relative z-10 min-h-screen flex flex-col justify-center">
        
        {/* Top PWA Status, Offline Gate Wallet & Install Bar */}
        <nav className="flex flex-wrap items-center justify-between gap-2.5 mb-7 px-3.5 py-2.5 rounded-2xl bg-slate-900/75 border border-slate-800/90 backdrop-blur-md shadow-lg">
          <div className="flex items-center gap-2 text-xs">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono font-bold border ${
                isOnline
                  ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300'
                  : 'bg-amber-950/90 border-amber-500/50 text-amber-300'
              }`}
            >
              {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
              {isOnline ? 'ONLINE SYNC' : 'OFFLINE GATE MODE'}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
              <HardDrive className="w-3 h-3 text-cyan-400" />
              {swStatus === 'active' ? 'SW CACHED' : 'VAULT READY'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playUiSound('click');
                setComplaintSubmitted(false);
                setActiveModal('complaint');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-200 text-xs font-bold transition-all active:scale-95"
            >
              <MessageSquareWarning className="w-3.5 h-3.5 text-rose-400" />
              <span>Complaint Box</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playUiSound('click');
                setSelectedWalletId(bookedTickets[0]?.id || INITIAL_SAMPLE_TICKET.id);
                setActiveModal('wallet');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-200 text-xs font-bold transition-all active:scale-95"
            >
              <QrCode className="w-3.5 h-3.5 text-cyan-400" />
              <span>Gate QR Wallet</span>
              <span className="px-1.5 py-0.5 rounded-md bg-cyan-400 text-slate-950 font-mono text-[10px] font-black">
                {bookedTickets.length}
              </span>
            </button>

            {!isInstalled ? (
              <button
                type="button"
                onClick={handleTriggerInstall}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 text-xs font-extrabold transition-all shadow-[0_0_16px_rgba(0,242,254,0.25)] active:scale-95"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Install App</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                <CheckCircle className="w-3.5 h-3.5" /> App Installed
              </span>
            )}
          </div>
        </nav>

        {/* Hero Header */}
        <header className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/80 border border-emerald-500/35 mb-5 shadow-[0_0_20px_rgba(0,255,136,0.12)] backdrop-blur-md"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold text-emerald-400 tracking-wider">
              UPI INSTANT PAY • OTP VERIFIED • {INDIAN_CITIES.length} CITIES
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-3 text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400"
          >
            METRO <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-300 to-blue-500">CONNECT</span>
          </motion.h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Book with Paytm, Google Pay & PhonePe UPI, verify via Messenger or Email OTP, and track any booked Ticket ID live.
          </p>
        </header>

        {/* Stable Grounded High-Speed Train Animation */}
        <TrainAnimation />

        {/* Four Dashboard Quick-Access Cards */}
        <div className="grid sm:grid-cols-2 gap-5 mt-4">
          
          {/* Card A: Book Ticket / Route Explorer */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              playUiSound('click');
              setStep(1);
              resetOtpState();
              setGeneratedTicket(null);
              setActiveModal('book');
            }}
            className="relative group text-left p-6 rounded-3xl bg-slate-900/80 backdrop-blur-md border border-cyan-500/35 hover:border-cyan-400 transition-all shadow-[0_0_30px_rgba(0,242,254,0.1)] overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/15 via-transparent to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(0,242,254,0.4)]">
                  <Ticket className="w-6 h-6 text-slate-950" />
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-cyan-950/90 border border-cyan-500/40 text-cyan-300">
                  PAYTM • GPAY • OTP
                </span>
              </div>
              <h3 className="text-xl font-bold mb-1.5 text-white">Book Ticket / Route Explorer</h3>
              <p className="text-slate-400 text-xs sm:text-sm mb-4">
                Enter passenger names, verify Messenger/Email OTP, and pay via Paytm, Google Pay, or PhonePe UPI.
              </p>
            </div>
            <div className="flex items-center text-cyan-400 font-semibold text-sm group-hover:translate-x-2 transition-transform">
              Launch Route Explorer <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </motion.button>

          {/* Card B: Check Ticket Confirmation Status */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              playUiSound('click');
              setActiveModal('status');
            }}
            className="relative group text-left p-6 rounded-3xl bg-slate-900/80 backdrop-blur-md border border-slate-700/70 hover:border-cyan-400/70 transition-all shadow-lg overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-cyan-500/40 flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(0,242,254,0.25)] transition-shadow">
                  <Search className="w-6 h-6 text-cyan-400" />
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-800 border border-slate-600 text-slate-300">
                  {bookedTickets.length} SAVED PASSES
                </span>
              </div>
              <h3 className="text-xl font-bold mb-1.5 text-white">Check Ticket Confirmation Status</h3>
              <p className="text-slate-400 text-xs sm:text-sm mb-4">
                Look up any booked Ticket ID, Phone, or Email for real-time platform, coach, UPI receipt, and passenger manifest.
              </p>
            </div>
            <div className="flex items-center text-cyan-400 font-semibold text-sm group-hover:translate-x-2 transition-transform">
              Verify Booking Status <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </motion.button>

          {/* Card C: Train Timetable & Schedule */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              playUiSound('click');
              setActiveModal('timetable');
            }}
            className="relative group text-left p-6 rounded-3xl bg-slate-900/80 backdrop-blur-md border border-amber-500/35 hover:border-amber-400 transition-all shadow-[0_0_30px_rgba(255,183,0,0.08)] overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/15 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-amber-500/40 flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(255,183,0,0.3)] transition-shadow">
                  <Calendar className="w-6 h-6 text-amber-400" />
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-amber-950/90 border border-amber-500/40 text-amber-300">
                  {TRAIN_SCHEDULE.length} EXPRESS TRAINS
                </span>
              </div>
              <h3 className="text-xl font-bold mb-1.5 text-white">Train Timetable & Schedule</h3>
              <p className="text-slate-400 text-xs sm:text-sm mb-4">
                View visual departure timelines, station-by-station stops, coach rake positions, and book directly.
              </p>
            </div>
            <div className="flex items-center text-amber-400 font-semibold text-sm group-hover:translate-x-2 transition-transform">
              Open Train Timetable <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </motion.button>

          {/* Card D: Live Train Status (Tracks Your Booked Ticket IDs!) */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              playUiSound('click');
              setTrackerInitialId(bookedTickets[0]?.id || "");
              setActiveModal('tracker');
            }}
            className="relative group text-left p-6 rounded-3xl bg-slate-900/80 backdrop-blur-md border border-emerald-500/35 hover:border-emerald-400 transition-all shadow-[0_0_30px_rgba(0,255,136,0.08)] overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-emerald-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(0,255,136,0.25)]">
                  <Radio className="w-6 h-6 text-emerald-400 animate-pulse" />
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-300">
                  LIVE • {previewSpeed} KM/H
                </span>
              </div>
              <h3 className="text-xl font-bold mb-1.5 text-white">Live Train Status</h3>
              <p className="text-slate-400 text-xs sm:text-sm mb-3">
                Enter your booked Ticket ID (e.g. {bookedTickets[0]?.id || "MTR-9901-ACTIVE"}) to track your train live on GPS.
              </p>

              <div className="mb-4 p-2.5 rounded-xl bg-slate-950/75 border border-slate-800">
                <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1.5">
                  <span>{bookedTickets[0]?.id || "#22436 NDLS → BSB"}</span>
                  <span className="text-amber-300">PF {bookedTickets[0]?.platform || "1"} • LIVE</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${previewPct}%` }}
                    className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center text-emerald-400 font-semibold text-sm group-hover:translate-x-2 transition-transform">
              Track My Train by Ticket ID <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </motion.button>
        </div>

        {/* Dedicated Passenger Complaint & Feedback Box Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-5 sm:p-6 rounded-3xl bg-slate-900/80 backdrop-blur-md border border-rose-500/35 hover:border-rose-400/70 transition-all shadow-[0_0_30px_rgba(244,63,94,0.08)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-center shrink-0">
              <MessageSquareWarning className="w-6 h-6 text-rose-400" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-white">Passenger Complaint & Feedback Box</h3>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-950/90 border border-rose-500/40 text-rose-300">
                  24×7 RAIL HELP
                </span>
              </div>
              <p className="text-slate-400 text-xs sm:text-sm">
                Faced any issue with coach cleanliness, delay, UPI payment, or station facilities? Share your complaint directly with us.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playUiSound('click');
              setComplaintSubmitted(false);
              setActiveModal('complaint');
            }}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-slate-950 font-extrabold text-xs tracking-wide transition-all flex items-center justify-center gap-2 shrink-0 shadow-[0_0_20px_rgba(244,63,94,0.25)]"
          >
            <MessageSquareWarning className="w-4 h-4" /> Submit a Complaint
          </button>
        </motion.div>
      </main>

      {/* --- MODALS --- */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModals}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={`relative w-full ${
                activeModal === 'timetable' ? 'max-w-5xl' : activeModal === 'tracker' ? 'max-w-3xl' : 'max-w-2xl'
              } max-h-[92vh] overflow-y-auto bg-slate-900/95 backdrop-blur-xl border border-slate-700/70 rounded-3xl shadow-2xl transition-all`}
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-30 flex items-center justify-between p-5 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleModalBack}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-400/50 text-slate-200 text-xs font-bold transition-all active:scale-95"
                  >
                    <ArrowLeft className="w-4 h-4 text-cyan-400" />
                    <span>
                      {activeModal === 'book' && step > 1
                        ? `Back to Step ${step - 1}`
                        : activeModal === 'book' && (modalOrigin === 'timetable' || modalOrigin === 'tracker')
                        ? `Back to ${modalOrigin === 'timetable' ? 'Timetable' : 'Tracker'}`
                        : activeModal === 'wallet' && modalOrigin === 'book' && generatedTicket
                        ? 'Back to Ticket'
                        : activeModal === 'tracker' && modalOrigin === 'book' && generatedTicket
                        ? 'Back to Ticket'
                        : 'Back'}
                    </span>
                  </button>
                  <h2 className="text-lg md:text-xl font-bold flex items-center gap-2.5 text-white">
                    {activeModal === 'book' && <><Ticket className="text-cyan-400 w-5 h-5" /> Pan-India Ticket Counter</>}
                    {activeModal === 'tracker' && <><Radio className="text-emerald-400 w-5 h-5 animate-pulse" /> Live Train Tracker</>}
                    {activeModal === 'timetable' && <><Calendar className="text-amber-400 w-5 h-5" /> Live Train Timetable & Schedule</>}
                    {activeModal === 'status' && <><Search className="text-emerald-400 w-5 h-5" /> Ticket Confirmation Lookup</>}
                    {activeModal === 'wallet' && <><QrCode className="text-cyan-400 w-5 h-5" /> Offline Gate Pass Wallet</>}
                    {activeModal === 'install' && <><Smartphone className="text-emerald-400 w-5 h-5" /> Install MetroConnect PWA</>}
                    {activeModal === 'complaint' && <><MessageSquareWarning className="text-rose-400 w-5 h-5" /> Passenger Complaint Box</>}
                  </h2>
                </div>
                <button type="button" onClick={closeModals} className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors" title="Close">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className={activeModal === 'timetable' ? 'p-4 md:p-6' : 'p-6'}>
                
                {/* === BOOK TICKET 5-STEP FLOW === */}
                {activeModal === 'book' && (
                  <div>
                    {/* 5-Step Progress Bar */}
                    {step < 5 && (
                      <div className="flex items-center justify-between mb-6 px-1">
                        {[
                          { num: 1, label: 'Route' },
                          { num: 2, label: 'Class & Pax' },
                          { num: 3, label: 'Names' },
                          { num: 4, label: 'OTP & UPI' }
                        ].map((s, idx) => (
                          <React.Fragment key={s.num}>
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold transition-colors ${
                                  step >= s.num
                                    ? 'bg-cyan-400 text-slate-950 shadow-[0_0_12px_rgba(0,242,254,0.4)]'
                                    : 'bg-slate-800 text-slate-500 border border-slate-700'
                                }`}
                              >
                                {s.num}
                              </div>
                              <span className={`text-xs font-bold hidden sm:inline ${step >= s.num ? 'text-white' : 'text-slate-500'}`}>
                                {s.label}
                              </span>
                            </div>
                            {idx < 3 && (
                              <div className={`flex-1 h-[2px] mx-2 ${step > s.num ? 'bg-cyan-400' : 'bg-slate-800'}`} />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    )}

                    {/* STEP 1: ROUTE SELECTION */}
                    {step === 1 && (
                      <div className="space-y-5">
                        {bookingData.trainNo && (
                          <div className="p-3 rounded-2xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-between text-xs">
                            <span className="text-cyan-200 font-semibold">
                              Selected Train: <strong className="font-mono text-white">#{bookingData.trainNo} {bookingData.trainName}</strong>
                            </span>
                            <span className="font-mono text-amber-300 font-bold">Dep {bookingData.depTime}</span>
                          </div>
                        )}

                        <div className="space-y-3">
                          <CitySelector
                            label="Origin Station (From)"
                            value={bookingData.from}
                            onChange={(val) => setBookingData({ ...bookingData, from: val })}
                            accentColor="cyan"
                            excludeCity={bookingData.to}
                          />

                          <div className="flex justify-center -my-1">
                            <button
                              type="button"
                              onClick={handleSwapStations}
                              className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-400 transition-transform active:rotate-180"
                              title="Swap Stations"
                            >
                              <ArrowUpDown className="w-4 h-4" />
                            </button>
                          </div>

                          <CitySelector
                            label="Destination Station (To)"
                            value={bookingData.to}
                            onChange={(val) => setBookingData({ ...bookingData, to: val })}
                            accentColor="amber"
                            excludeCity={bookingData.from}
                          />
                        </div>

                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                            Popular Express Corridors
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {POPULAR_ROUTES.map((route) => (
                              <button
                                key={`${route.from}-${route.to}`}
                                type="button"
                                onClick={() => {
                                  playUiSound('click');
                                  setBookingData((prev) => ({
                                    ...prev,
                                    from: route.from,
                                    to: route.to
                                  }));
                                }}
                                className="px-3 py-1.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/50 text-xs text-slate-300 transition-all"
                              >
                                {route.from} → {route.to}
                              </button>
                            ))}
                          </div>
                        </div>

                        {originCityObj && destCityObj && exactDistanceKm > 0 && (
                          <RouteCorridorVisualizer
                            originCity={originCityObj}
                            destCity={destCityObj}
                            distanceKm={exactDistanceKm}
                            travelTime={estimatedTime}
                          />
                        )}

                        <div className="flex items-center justify-between gap-3 pt-2">
                          <button
                            type="button"
                            onClick={handleModalBack}
                            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-xs transition-colors"
                          >
                            <ArrowLeft className="w-4 h-4 text-cyan-400" /> Back
                          </button>

                          <button
                            type="button"
                            onClick={handleBookNext}
                            className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-extrabold text-sm tracking-wide transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,242,254,0.25)]"
                          >
                            Next: Select Coach & Passengers <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 2: COACH CLASS & PASSENGER COUNTS */}
                    {step === 2 && (
                      <div className="space-y-6">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                            Select Coach Class
                          </label>
                          <div className="grid sm:grid-cols-3 gap-3">
                            {Object.entries(COACH_TYPES).map(([key, info]) => {
                              const Icon = info.icon;
                              const active = bookingData.coach === key;
                              return (
                                <button
                                  key={key}
                                  type="button"
                                  onClick={() => {
                                    playUiSound('click');
                                    setBookingData({ ...bookingData, coach: key });
                                  }}
                                  className={`p-4 rounded-2xl border text-left transition-all ${
                                    active
                                      ? 'bg-cyan-950/60 border-cyan-400 shadow-[0_0_20px_rgba(0,242,254,0.18)]'
                                      : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'
                                  }`}
                                >
                                  <Icon className={`w-6 h-6 mb-2 ${active ? 'text-cyan-300' : 'text-slate-400'}`} />
                                  <p className="font-bold text-sm text-white">{info.label}</p>
                                  <p className="text-[11px] text-slate-400 mt-0.5">{info.desc}</p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700 flex items-center justify-between">
                            <div>
                              <p className="font-bold text-sm text-white">Adults (12+ yrs)</p>
                              <p className="text-[11px] text-slate-400">Full Ticket Fare</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => {
                                  playUiSound('click');
                                  setBookingData(prev => ({
                                    ...prev,
                                    passengers: { ...prev.passengers, adults: Math.max(1, prev.passengers.adults - 1) }
                                  }));
                                }}
                                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 font-bold text-white hover:border-cyan-400"
                              >
                                -
                              </button>
                              <span className="font-mono font-bold text-base w-5 text-center">{bookingData.passengers.adults}</span>
                              <button
                                type="button"
                                onClick={() => {
                                  playUiSound('click');
                                  setBookingData(prev => ({
                                    ...prev,
                                    passengers: { ...prev.passengers, adults: Math.min(6, prev.passengers.adults + 1) }
                                  }));
                                }}
                                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 font-bold text-white hover:border-cyan-400"
                              >
                                +
                              </button>
                            </div>
                          </div>

                          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700 flex items-center justify-between">
                            <div>
                              <p className="font-bold text-sm text-white">Children (5–11 yrs)</p>
                              <p className="text-[11px] text-slate-400">50% Child Concession</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => {
                                  playUiSound('click');
                                  setBookingData(prev => ({
                                    ...prev,
                                    passengers: { ...prev.passengers, children: Math.max(0, prev.passengers.children - 1) }
                                  }));
                                }}
                                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 font-bold text-white hover:border-cyan-400"
                              >
                                -
                              </button>
                              <span className="font-mono font-bold text-base w-5 text-center">{bookingData.passengers.children}</span>
                              <button
                                type="button"
                                onClick={() => {
                                  playUiSound('click');
                                  setBookingData(prev => ({
                                    ...prev,
                                    passengers: { ...prev.passengers, children: Math.min(4, prev.passengers.children + 1) }
                                  }));
                                }}
                                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 font-bold text-white hover:border-cyan-400"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-950/80 border border-cyan-500/30 flex items-center justify-between">
                          <div>
                            <p className="text-xs text-slate-400">Estimated Total Fare ({exactDistanceKm} km)</p>
                            <p className="text-2xl font-black font-mono text-cyan-300">₹{fareBreakdown.total}</p>
                          </div>
                          <span className="text-xs font-mono text-emerald-400">
                            {bookingData.passengers.adults + bookingData.passengers.children} Passenger(s)
                          </span>
                        </div>

                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              playUiSound('click');
                              setStep(1);
                            }}
                            className="px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-sm flex items-center gap-1.5"
                          >
                            <ArrowLeft className="w-4 h-4 text-cyan-400" /> Back
                          </button>
                          <button
                            type="button"
                            onClick={handleBookNext}
                            className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2"
                          >
                            Next: Enter Passenger Names <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: ENTER PASSENGER NAMES & DETAILS */}
                    {step === 3 && (
                      <div className="space-y-5">
                        <div className="p-3.5 rounded-2xl bg-cyan-950/50 border border-cyan-500/30 flex items-center gap-2.5 text-xs text-cyan-200">
                          <UserCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>
                            Enter the <strong>full name</strong> of each passenger below. These names will be printed directly onto your generated ticket & QR pass.
                          </span>
                        </div>

                        <div className="space-y-3.5 max-h-[38vh] overflow-y-auto pr-1">
                          {bookingData.passengerDetails.map((pax, idx) => (
                            <div
                              key={idx}
                              className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/90 space-y-3"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                                  Passenger {idx + 1} • {pax.type}
                                </span>
                                <span className="text-[11px] font-mono text-slate-400">
                                  {COACH_TYPES[bookingData.coach].label}
                                </span>
                              </div>

                              <div className="grid sm:grid-cols-12 gap-3">
                                <div className="sm:col-span-6">
                                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                                    Full Name <span className="text-rose-400">*</span>
                                  </label>
                                  <input
                                    type="text"
                                    placeholder={pax.type === 'Adult' ? 'e.g. Aarav Sharma' : 'e.g. Riya Sharma'}
                                    value={pax.name}
                                    onChange={(e) => updatePassengerField(idx, 'name', e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                                  />
                                </div>

                                <div className="sm:col-span-3">
                                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                                    Age
                                  </label>
                                  <input
                                    type="number"
                                    min="1"
                                    max="120"
                                    placeholder={pax.type === 'Adult' ? '28' : '8'}
                                    value={pax.age}
                                    onChange={(e) => updatePassengerField(idx, 'age', e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
                                  />
                                </div>

                                <div className="sm:col-span-3">
                                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                                    Gender
                                  </label>
                                  <select
                                    value={pax.gender}
                                    onChange={(e) => updatePassengerField(idx, 'gender', e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
                                  >
                                    <option value="M">Male (M)</option>
                                    <option value="F">Female (F)</option>
                                    <option value="O">Other (O)</option>
                                  </select>
                                </div>
                              </div>

                              <div>
                                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                                  Govt ID / Metro Card Tag (Optional)
                                </label>
                                <input
                                  type="text"
                                  placeholder="e.g. AADHAAR-4512 or NCMC-901"
                                  value={pax.idTag}
                                  onChange={(e) => updatePassengerField(idx, 'idTag', e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2 px-3 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-mono uppercase"
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                              Messenger / Mobile Number
                            </label>
                            <input
                              type="tel"
                              maxLength={10}
                              placeholder="e.g. 9876543210"
                              value={bookingData.phone}
                              onChange={(e) =>
                                setBookingData({ ...bookingData, phone: e.target.value.replace(/\D/g, '') })
                              }
                              className="w-full bg-slate-800/70 border border-slate-700 rounded-xl py-2.5 px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                              Email Address (For E-Ticket & OTP)
                            </label>
                            <input
                              type="email"
                              placeholder="e.g. passenger@gmail.com"
                              value={bookingData.email}
                              onChange={(e) =>
                                setBookingData({ ...bookingData, email: e.target.value })
                              }
                              className="w-full bg-slate-800/70 border border-slate-700 rounded-xl py-2.5 px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                            />
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              playUiSound('click');
                              setStep(2);
                            }}
                            className="px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-sm flex items-center gap-1.5"
                          >
                            <ArrowLeft className="w-4 h-4 text-cyan-400" /> Back
                          </button>
                          <button
                            type="button"
                            onClick={handleBookNext}
                            className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2"
                          >
                            Next: OTP Verification & UPI Payment <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 4: MESSENGER / EMAIL OTP VERIFICATION + UPI PAYMENT (PAYTM / GPAY / PHONEPE / BHIM) */}
                    {step === 4 && (
                      <div className="space-y-5">
                        {/* 1. Messenger / Email OTP Verification Card */}
                        <div className="p-4 rounded-2xl bg-slate-950/90 border border-amber-500/40 space-y-3.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                              <KeyRound className="w-4 h-4 text-amber-400" />
                              Step 4A: Security OTP Verification (Required)
                            </span>
                            {otpVerified ? (
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/50 text-emerald-300 text-[10px] font-mono font-black flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" /> VERIFIED
                              </span>
                            ) : (
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-950 border border-amber-500/50 text-amber-300 text-[10px] font-mono font-bold">
                                PENDING OTP
                              </span>
                            )}
                          </div>

                          {/* Channel Switch: Messenger/SMS vs Email */}
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                playUiSound('click');
                                setOtpChannel('messenger');
                                setOtpRecipient(bookingData.phone || '');
                                resetOtpState();
                              }}
                              className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                                otpChannel === 'messenger'
                                  ? 'bg-cyan-950/80 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(0,242,254,0.18)]'
                                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                              }`}
                            >
                              <MessageSquare className="w-4 h-4 text-cyan-400" /> Messenger / SMS OTP
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                playUiSound('click');
                                setOtpChannel('email');
                                setOtpRecipient(bookingData.email || '');
                                resetOtpState();
                              }}
                              className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                                otpChannel === 'email'
                                  ? 'bg-emerald-950/80 border-emerald-400 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.18)]'
                                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                              }`}
                            >
                              <Mail className="w-4 h-4 text-emerald-400" /> Email OTP
                            </button>
                          </div>

                          {/* Recipient Input + Send OTP Button */}
                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              type={otpChannel === 'messenger' ? 'tel' : 'email'}
                              maxLength={otpChannel === 'messenger' ? 10 : 64}
                              value={otpRecipient}
                              disabled={otpVerified}
                              onChange={(e) => {
                                const val = otpChannel === 'messenger'
                                  ? e.target.value.replace(/\D/g, '')
                                  : e.target.value;
                                setOtpRecipient(val);
                              }}
                              placeholder={
                                otpChannel === 'messenger'
                                  ? 'Enter 10-digit Messenger / Mobile No.'
                                  : 'Enter Email (e.g. aarav@gmail.com)'
                              }
                              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400 font-mono disabled:opacity-60"
                            />
                            {!otpVerified && (
                              <button
                                type="button"
                                onClick={handleSendOtp}
                                disabled={otpSent && otpResendTimer > 0}
                                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:bg-slate-800 disabled:text-slate-400 text-slate-950 font-extrabold text-xs tracking-wide transition-all shrink-0 flex items-center justify-center gap-1.5"
                              >
                                <RefreshCw className="w-3.5 h-3.5" />
                                {otpSent
                                  ? otpResendTimer > 0
                                    ? `Resend (${otpResendTimer}s)`
                                    : 'Resend OTP'
                                  : `Send ${otpChannel === 'messenger' ? 'Messenger' : 'Email'} OTP`}
                              </button>
                            )}
                          </div>

                          {/* Live Simulated Messenger/Email Inbox Preview + 6-Digit Verification Input */}
                          {otpSent && !otpVerified && (
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="space-y-2.5 pt-1"
                            >
                              <div className="p-2.5 rounded-xl bg-slate-900 border border-cyan-500/35 flex items-center justify-between text-xs">
                                <span className="text-slate-300">
                                  {otpChannel === 'messenger' ? '💬 Messenger Alert:' : '📧 Email Inbox:'}{' '}
                                  Your MetroConnect OTP is <strong className="font-mono text-cyan-300 text-sm tracking-widest">{generatedOtpCode}</strong>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    playUiSound('click');
                                    setEnteredOtpCode(generatedOtpCode);
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-mono text-[10px] font-bold hover:bg-cyan-500/30 shrink-0 ml-2"
                                >
                                  Auto-Fill OTP
                                </button>
                              </div>

                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  maxLength={6}
                                  value={enteredOtpCode}
                                  onChange={(e) => setEnteredOtpCode(e.target.value.replace(/\D/g, ''))}
                                  onKeyDown={(e) => e.key === 'Enter' && handleVerifyOtp()}
                                  placeholder="Enter 6-digit OTP"
                                  className="flex-1 bg-slate-900 border border-emerald-500/50 rounded-xl py-2.5 px-3.5 text-sm text-white tracking-[0.35em] text-center font-mono font-black placeholder:tracking-normal placeholder:font-normal placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
                                />
                                <button
                                  type="button"
                                  onClick={handleVerifyOtp}
                                  className="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs tracking-wide transition-all shrink-0"
                                >
                                  Verify OTP
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </div>

                        {/* 2. UPI Payment App Selection (Paytm, Google Pay, PhonePe, BHIM UPI) */}
                        <div className="p-4 rounded-2xl bg-slate-950/90 border border-cyan-500/35 space-y-3.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                              <Wallet className="w-4 h-4 text-cyan-400" />
                              Step 4B: Select UPI Payment App
                            </span>
                            <span className="text-[10px] font-mono text-emerald-400 font-bold">
                              NPCI 256-BIT SECURE
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            {UPI_PROVIDERS.map((upi) => {
                              const selected = bookingData.upiProvider === upi.id;
                              return (
                                <button
                                  key={upi.id}
                                  type="button"
                                  onClick={() => {
                                    playUiSound('click');
                                    setBookingData((prev) => ({ ...prev, upiProvider: upi.id }));
                                  }}
                                  className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden ${
                                    selected
                                      ? upi.borderActive
                                      : 'bg-slate-900/80 border-slate-700/80 hover:border-slate-500'
                                  }`}
                                >
                                  <div className="flex items-center justify-between mb-2">
                                    <span className={`px-2 py-0.5 rounded-md bg-gradient-to-r ${upi.accent} text-slate-950 font-black text-[10px] font-mono`}>
                                      {upi.shortCode}
                                    </span>
                                    {selected && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
                                  </div>
                                  <p className="text-xs font-extrabold text-white">{upi.name}</p>
                                  <p className="text-[10px] font-mono text-slate-400 mt-0.5">{upi.badge}</p>
                                </button>
                              );
                            })}
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                              Your UPI ID / VPA (Optional — defaults to mobile UPI handle)
                            </label>
                            <input
                              type="text"
                              value={bookingData.upiId}
                              onChange={(e) => setBookingData({ ...bookingData, upiId: e.target.value })}
                              placeholder={`e.g. ${(bookingData.phone || '9876543210')}${(UPI_PROVIDERS.find((u) => u.id === bookingData.upiProvider) || UPI_PROVIDERS[1]).handle}`}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-3.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
                            />
                          </div>
                        </div>

                        {/* 3. Compact Fare Summary */}
                        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-white">
                              {bookingData.from} → {bookingData.to} ({exactDistanceKm} km)
                            </span>
                            <span className="text-slate-400 font-mono">
                              {bookingData.passengerDetails.length} Pax • {COACH_TYPES[bookingData.coach].label}
                            </span>
                          </div>
                          <div className="flex justify-between text-base font-black text-white pt-2 border-t border-slate-800">
                            <span>Total UPI Payable</span>
                            <span className="font-mono text-emerald-400">₹{fareBreakdown.total}</span>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              playUiSound('click');
                              setStep(3);
                            }}
                            disabled={isProcessing}
                            className="px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-sm flex items-center gap-1.5"
                          >
                            <ArrowLeft className="w-4 h-4 text-cyan-400" /> Back
                          </button>

                          <button
                            type="button"
                            onClick={handlePayment}
                            disabled={isProcessing || !otpVerified}
                            className={`flex-1 py-3.5 rounded-2xl font-extrabold text-sm tracking-wide transition-all flex items-center justify-center gap-2 ${
                              otpVerified
                                ? 'bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 shadow-[0_0_25px_rgba(0,255,136,0.3)]'
                                : 'bg-slate-800 text-slate-400 border border-slate-700 cursor-not-allowed'
                            }`}
                          >
                            <CreditCard className="w-4 h-4" />
                            {isProcessing
                              ? `Processing ${(UPI_PROVIDERS.find((u) => u.id === bookingData.upiProvider) || UPI_PROVIDERS[1]).name}...`
                              : !otpVerified
                              ? 'Verify OTP Above to Unlock UPI Pay'
                              : `Pay ₹${fareBreakdown.total} via ${(UPI_PROVIDERS.find((u) => u.id === bookingData.upiProvider) || UPI_PROVIDERS[1]).name}`}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 5: GENERATED TICKET & DIGITAL BOARDING PASS */}
                    {step === 5 && generatedTicket && (
                      <div className="space-y-5">
                        <div className="rounded-3xl p-6 bg-gradient-to-b from-slate-800 to-slate-950 border border-emerald-500/45 shadow-2xl space-y-5">
                          <div className="flex items-center justify-between border-b border-slate-700/80 pb-4">
                            <div>
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/50 text-emerald-300 text-[10px] font-mono font-black">
                                {generatedTicket.status} • OTP & UPI VERIFIED
                              </span>
                              <h3 className="text-xl font-black font-mono text-white mt-1.5">{generatedTicket.id}</h3>
                              <p className="text-xs text-cyan-300 font-semibold">
                                #{generatedTicket.trainNo} {generatedTicket.trainName}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-[10px] uppercase text-slate-400 font-bold">Platform</p>
                              <p className="text-2xl font-black text-amber-400">{generatedTicket.platform}</p>
                              <p className="text-[10px] font-mono text-slate-400">Gate Timer {formatCountdown(passCountdown)}</p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-[10px] uppercase text-slate-400 font-bold">From</p>
                              <p className="text-lg font-extrabold text-white">{generatedTicket.from}</p>
                            </div>
                            <div className="text-center">
                              <span className="text-xs font-mono text-cyan-300 font-bold">{generatedTicket.distanceKm} km</span>
                              <ArrowRight className="w-5 h-5 text-emerald-400 mx-auto" />
                            </div>
                            <div className="text-right">
                              <p className="text-[10px] uppercase text-slate-400 font-bold">To</p>
                              <p className="text-lg font-extrabold text-white">{generatedTicket.to}</p>
                            </div>
                          </div>

                          {/* UPI & OTP Verification Receipt Strip */}
                          <div className="grid sm:grid-cols-2 gap-2 p-3 rounded-2xl bg-slate-950/80 border border-emerald-500/30 text-[11px]">
                            <div>
                              <span className="text-slate-400 block">Paid Via UPI:</span>
                              <span className="font-bold text-emerald-300">{generatedTicket.paymentMethod}</span>
                              <span className="block font-mono text-[10px] text-slate-400">{generatedTicket.upiTxnId}</span>
                            </div>
                            <div className="sm:text-right">
                              <span className="text-slate-400 block">OTP Verified On:</span>
                              <span className="font-bold text-cyan-300">{generatedTicket.verifiedVia}</span>
                              <span className="block font-mono text-[10px] text-slate-400">Amount: ₹{generatedTicket.amount}</span>
                            </div>
                          </div>

                          {/* Printed Passenger Names Manifest */}
                          <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 space-y-2">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                              Booked Passengers ({generatedTicket.passengerDetails?.length || 1})
                            </p>
                            {(generatedTicket.passengerDetails || []).map((pax, idx) => (
                              <div key={idx} className="flex items-center justify-between text-xs border-b border-slate-800/80 last:border-b-0 pb-1.5 last:pb-0">
                                <div>
                                  <span className="font-extrabold text-white">{idx + 1}. {pax.name}</span>
                                  <span className="text-slate-400 ml-2">({pax.type}, {pax.age}y/{pax.gender})</span>
                                  {pax.idTag && <span className="ml-2 text-[10px] font-mono text-amber-300">[{pax.idTag}]</span>}
                                </div>
                                <span className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-500/40 font-mono font-bold text-cyan-300">
                                  {pax.seat}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="pt-2">
                            <QRCodeMock seed={generatedTicket.id} showBarcode />
                            <p className="text-[11px] font-mono text-center text-slate-400 mt-2">
                              Saved to Offline Gate Wallet & Live Train Tracker ({generatedTicket.id})
                            </p>
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-2.5">
                          <button
                            type="button"
                            onClick={handleDownloadPass}
                            className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center justify-center gap-1.5"
                          >
                            <Download className="w-4 h-4" /> Download Pass
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              playUiSound('click');
                              setTrackerInitialId(generatedTicket.id);
                              setModalOrigin('book');
                              setActiveModal('tracker');
                            }}
                            className="py-3 px-4 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-200 font-bold text-xs flex items-center justify-center gap-1.5"
                          >
                            <Radio className="w-4 h-4 text-emerald-400" /> Track Live Status
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              playUiSound('click');
                              setSelectedWalletId(generatedTicket.id);
                              setModalOrigin('book');
                              setActiveModal('wallet');
                            }}
                            className="py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-1.5"
                          >
                            <QrCode className="w-4 h-4" /> Gate QR Wallet
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* === LIVE TRAIN TRACKER MODAL === */}
                {activeModal === 'tracker' && (
                  <div className="space-y-4">
                    <LiveTrainTrackerSection
                      onBookTrackedTrain={handleSelectScheduledTrain}
                      bookedTickets={bookedTickets}
                      initialSearchId={trackerInitialId}
                    />
                  </div>
                )}

                {/* === TRAIN TIMETABLE MODAL === */}
                {activeModal === 'timetable' && (
                  <div className="space-y-4">
                    <TrainTimetableSection onSelectTrain={handleSelectScheduledTrain} />
                  </div>
                )}

                {/* === CHECK TICKET CONFIRMATION STATUS MODAL === */}
                {activeModal === 'status' && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Enter Ticket ID, Email, or 10-Digit Mobile Number
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleStatusSearch()}
                          placeholder="e.g. MTR-9901-ACTIVE or 9876543210"
                          className="flex-1 bg-slate-800/70 border border-slate-700 rounded-xl py-3 px-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400 font-mono uppercase"
                        />
                        <button
                          type="button"
                          onClick={() => handleStatusSearch()}
                          disabled={isSearching}
                          className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-extrabold text-xs tracking-wide hover:from-emerald-300 hover:to-cyan-300 transition-all"
                        >
                          {isSearching ? 'Checking...' : 'Check Status'}
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mt-2.5">
                        <span className="text-[11px] text-slate-500">Your Saved Ticket IDs:</span>
                        {bookedTickets.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => {
                              setSearchQuery(t.id);
                              handleStatusSearch(t.id);
                            }}
                            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-cyan-300 hover:border-cyan-400"
                          >
                            {t.id}
                          </button>
                        ))}
                      </div>
                    </div>

                    {statusResult && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-5 rounded-3xl bg-slate-950/90 border border-emerald-500/45 space-y-4"
                      >
                        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                          <div>
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/50 text-emerald-300 text-[10px] font-mono font-black">
                              {statusResult.status}
                            </span>
                            <h3 className="text-lg font-black font-mono text-white mt-1">{statusResult.id}</h3>
                            <p className="text-xs text-cyan-300">#{statusResult.trainNo} {statusResult.trainName}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] uppercase text-slate-400 font-bold">Platform</p>
                            <p className="text-2xl font-black text-amber-400">{statusResult.platform}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <div>
                            <p className="text-[10px] uppercase text-slate-500 font-bold">From</p>
                            <p className="font-bold text-white">{statusResult.from}</p>
                          </div>
                          <span className="font-mono text-xs text-cyan-300">{statusResult.distanceKm} km</span>
                          <div className="text-right">
                            <p className="text-[10px] uppercase text-slate-500 font-bold">To</p>
                            <p className="font-bold text-white">{statusResult.to}</p>
                          </div>
                        </div>

                        {statusResult.paymentMethod && (
                          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-wrap justify-between gap-2 text-[11px] font-mono">
                            <span className="text-emerald-300">Paid: {statusResult.paymentMethod}</span>
                            <span className="text-slate-400">₹{statusResult.amount}</span>
                          </div>
                        )}

                        {statusResult.passengerDetails && statusResult.passengerDetails.length > 0 && (
                          <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-1.5 text-xs">
                            <p className="text-[10px] uppercase font-bold text-slate-400">Passenger Manifest</p>
                            {statusResult.passengerDetails.map((pax, idx) => (
                              <div key={idx} className="flex justify-between">
                                <span className="font-bold text-white">
                                  {idx + 1}. {pax.name} ({pax.age}y/{pax.gender})
                                </span>
                                <span className="font-mono text-cyan-300">{pax.seat}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="pt-2 flex flex-col items-center gap-3">
                          <QRCodeMock seed={statusResult.id} />
                          <button
                            type="button"
                            onClick={() => {
                              playUiSound('click');
                              setTrackerInitialId(statusResult.id);
                              setActiveModal('tracker');
                            }}
                            className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-200 font-bold text-xs flex items-center gap-1.5"
                          >
                            <Radio className="w-3.5 h-3.5 text-emerald-400" /> Track {statusResult.id} on Live GPS Map
                          </button>
                        </div>
                      </motion.div>
                    )}

                    <div className="flex justify-start pt-1">
                      <button
                        type="button"
                        onClick={handleModalBack}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4 text-cyan-400" /> Back to Dashboard
                      </button>
                    </div>
                  </div>
                )}

                {/* === OFFLINE GATE PASS WALLET MODAL === */}
                {activeModal === 'wallet' && (() => {
                  const activePass =
                    bookedTickets.find((t) => t.id === selectedWalletId) ||
                    bookedTickets[0] ||
                    INITIAL_SAMPLE_TICKET;

                  return (
                    <div className="space-y-6">
                      <div className="p-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 text-emerald-200">
                          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>
                            <strong>Offline Gate Vault Active:</strong> All {bookedTickets.length} QR & Barcode pass(es) work at station turnstiles offline.
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            playUiSound('click');
                            setScannerBoost((b) => !b);
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-all ${
                            scannerBoost
                              ? 'bg-amber-400 text-slate-950 shadow-[0_0_16px_rgba(255,183,0,0.4)]'
                              : 'bg-slate-800 text-slate-200 border border-slate-700 hover:border-amber-400/50'
                          }`}
                        >
                          <Sun className="w-3.5 h-3.5" />
                          {scannerBoost ? 'High-Contrast Gate Mode ON' : 'Boost Scanner Brightness'}
                        </button>
                      </div>

                      {bookedTickets.length > 1 && (
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                            Cached Boarding Passes ({bookedTickets.length})
                          </label>
                          <div className="flex gap-2 overflow-x-auto pb-1">
                            {bookedTickets.map((t) => {
                              const selected = t.id === activePass.id;
                              return (
                                <button
                                  key={t.id}
                                  type="button"
                                  onClick={() => {
                                    playUiSound('click');
                                    setSelectedWalletId(t.id);
                                    setScanResult(null);
                                  }}
                                  className={`px-3.5 py-2 rounded-xl border text-left shrink-0 transition-all ${
                                    selected
                                      ? 'bg-cyan-950/70 border-cyan-400 text-white shadow-[0_0_15px_rgba(0,242,254,0.18)]'
                                      : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-slate-200'
                                  }`}
                                >
                                  <p className="text-[11px] font-mono font-bold text-cyan-300">{t.id}</p>
                                  <p className="text-xs font-semibold truncate max-w-[160px]">
                                    {t.from} → {t.to}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div
                        className={`rounded-3xl p-6 border transition-all ${
                          scannerBoost
                            ? 'bg-white text-slate-950 border-white shadow-[0_0_50px_rgba(255,255,255,0.35)]'
                            : 'bg-gradient-to-b from-slate-800 to-slate-950 text-white border-cyan-500/40 shadow-2xl'
                        }`}
                      >
                        <div className="flex items-center justify-between border-b border-current/15 pb-4 mb-5">
                          <div>
                            <span
                              className={`text-[10px] font-mono font-black uppercase px-2.5 py-0.5 rounded-full ${
                                scannerBoost
                                  ? 'bg-slate-950 text-cyan-300'
                                  : 'bg-emerald-950 border border-emerald-500/40 text-emerald-300'
                              }`}
                            >
                              {activePass.status} • OFFLINE READY
                            </span>
                            <h3 className="text-lg font-black font-mono mt-1.5">{activePass.id}</h3>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] uppercase opacity-70 font-bold">Platform</p>
                            <p className="text-2xl font-black">{activePass.platform}</p>
                          </div>
                        </div>

                        <div className="flex justify-between items-center mb-4">
                          <div className="max-w-[42%]">
                            <p className="text-[10px] uppercase opacity-65 font-bold">From</p>
                            <p className="text-base font-extrabold truncate">{activePass.from}</p>
                          </div>
                          <div className="flex flex-col items-center px-2">
                            <span className="text-[10px] font-mono opacity-75 font-bold">{activePass.distanceKm} km</span>
                            <ChevronRight className="w-5 h-5 text-cyan-400" />
                          </div>
                          <div className="text-right max-w-[42%]">
                            <p className="text-[10px] uppercase opacity-65 font-bold">To</p>
                            <p className="text-base font-extrabold truncate">{activePass.to}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 text-xs py-3 px-3.5 rounded-2xl bg-current/5 mb-4">
                          <div>
                            <span className="block text-[10px] uppercase opacity-65 font-bold">Train</span>
                            <span className="font-mono font-bold">#{activePass.trainNo}</span>
                          </div>
                          <div className="text-center">
                            <span className="block text-[10px] uppercase opacity-65 font-bold">Coach / Seat</span>
                            <span className="font-mono font-bold">{activePass.seat}</span>
                          </div>
                          <div className="text-right">
                            <span className="block text-[10px] uppercase opacity-65 font-bold">Departure</span>
                            <span className="font-mono font-bold">{activePass.time}</span>
                          </div>
                        </div>

                        {activePass.passengerDetails && activePass.passengerDetails.length > 0 && (
                          <div className="mb-5 p-3 rounded-2xl bg-current/5 border border-current/10 space-y-1.5 text-xs">
                            <p className="text-[10px] uppercase tracking-wider opacity-70 font-bold">
                              Passengers ({activePass.passengerDetails.length})
                            </p>
                            {activePass.passengerDetails.map((pax, idx) => (
                              <div key={idx} className="flex items-center justify-between gap-2">
                                <span className="font-bold truncate">
                                  {idx + 1}. {pax.name}{' '}
                                  <span className="text-[10px] font-normal opacity-75">
                                    ({pax.age}y/{pax.gender} • {pax.type})
                                  </span>
                                </span>
                                <span className="font-mono font-bold text-[11px] shrink-0">
                                  {pax.seat}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-col items-center">
                          <div className={`relative p-3 rounded-2xl ${scannerBoost ? 'ring-4 ring-slate-950' : 'bg-white shadow-[0_0_30px_rgba(0,242,254,0.2)]'}`}>
                            <QRCodeMock seed={activePass.id} showBarcode />
                            {isScanningGate && (
                              <motion.div
                                initial={{ top: '6%' }}
                                animate={{ top: ['6%', '92%', '6%'] }}
                                transition={{ duration: 1.0, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute left-2 right-2 h-1 bg-rose-500 shadow-[0_0_14px_#f43f5e] rounded-full pointer-events-none"
                              />
                            )}
                          </div>

                          <div className="mt-4 flex flex-wrap justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleSimulateGateScan(activePass)}
                              disabled={isScanningGate}
                              className={`px-4 py-2.5 rounded-xl font-extrabold text-xs tracking-wide transition-all flex items-center gap-2 ${
                                scannerBoost
                                  ? 'bg-slate-950 text-cyan-300 hover:bg-slate-800'
                                  : 'bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 shadow-[0_0_18px_rgba(0,242,254,0.25)]'
                              }`}
                            >
                              <QrCode className="w-4 h-4" />
                              {isScanningGate ? 'Reading QR & Barcode...' : 'Test AFC Turnstile Scanner'}
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                playUiSound('click');
                                setTrackerInitialId(activePass.id);
                                setActiveModal('tracker');
                              }}
                              className={`px-4 py-2.5 rounded-xl font-extrabold text-xs tracking-wide transition-all flex items-center gap-1.5 ${
                                scannerBoost
                                  ? 'bg-slate-200 text-slate-950'
                                  : 'bg-slate-800 hover:bg-slate-700 border border-emerald-500/40 text-emerald-300'
                              }`}
                            >
                              <Radio className="w-4 h-4" /> Track Train Live
                            </button>
                          </div>

                          {scanResult && scanResult.ticketId === activePass.id && (
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="mt-3 w-full p-3 rounded-xl bg-emerald-950/90 border border-emerald-500/50 text-emerald-200 text-xs text-center font-mono"
                            >
                              ✅ GATE {scanResult.gateNo} UNLOCKED • {scanResult.paxCount} PAX VERIFIED AT {scanResult.timestamp}
                            </motion.div>
                          )}

                          <p className="text-[11px] font-mono uppercase tracking-widest mt-3 opacity-80 text-center">
                            Hold 10cm above Station AFC Optical Gate Reader
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-start pt-1">
                        <button
                          type="button"
                          onClick={handleModalBack}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold transition-colors"
                        >
                          <ArrowLeft className="w-4 h-4 text-cyan-400" />
                          {modalOrigin === 'book' && generatedTicket ? 'Back to Boarding Pass' : 'Back to Dashboard'}
                        </button>
                      </div>
                    </div>
                  );
                })()}

                {/* === PWA INSTALLATION MODAL === */}
                {activeModal === 'install' && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/70 border border-cyan-500/30">
                      <img
                        src={PWA_ICON_DATA_URL}
                        alt="MetroConnect App Icon"
                        className="w-16 h-16 rounded-2xl shadow-[0_0_20px_rgba(0,242,254,0.25)] shrink-0"
                      />
                      <div>
                        <h3 className="text-base font-extrabold text-white">MetroConnect India PWA</h3>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Install to your phone Home Screen for standalone full-screen launch and offline QR gate passes.
                        </p>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1.5">
                        <p className="font-bold text-cyan-300 flex items-center gap-1.5">
                          <Smartphone className="w-4 h-4" /> Android / Chrome / Edge
                        </p>
                        <p className="text-slate-400 leading-relaxed">
                          Tap the browser menu (<strong className="text-slate-200">⋮</strong>) and select <strong className="text-white">"Install app"</strong> or <strong className="text-white">"Add to Home screen"</strong>.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1.5">
                        <p className="font-bold text-emerald-300 flex items-center gap-1.5">
                          <Share2 className="w-4 h-4" /> iOS Safari (iPhone / iPad)
                        </p>
                        <p className="text-slate-400 leading-relaxed">
                          Tap the <strong className="text-slate-200">Share</strong> button at the bottom bar, scroll down, and tap <strong className="text-white">"Add to Home Screen"</strong>.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-slate-800">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Active PWA Manifest & Offline Service Worker
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyPwaSnippet('manifest.json', JSON.stringify(PWA_MANIFEST_OBJECT, null, 2))
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono text-cyan-300 transition-colors"
                        >
                          {copiedFile === 'manifest.json' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          Copy manifest.json
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyPwaSnippet('sw.js', PWA_SERVICE_WORKER_CODE)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono text-emerald-300 transition-colors"
                        >
                          {copiedFile === 'sw.js' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          Copy sw.js (Service Worker)
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-start pt-2">
                      <button
                        type="button"
                        onClick={handleModalBack}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4 text-cyan-400" /> Back to Dashboard
                      </button>
                    </div>
                  </div>
                )}

                {/* === PASSENGER COMPLAINT BOX MODAL === */}
                {activeModal === 'complaint' && (
                  <div className="space-y-6">
                    {!complaintSubmitted ? (
                      <form onSubmit={handleComplaintSubmit} className="space-y-4">
                        <div className="p-3.5 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-xs text-rose-200 flex items-center gap-2.5">
                          <MessageSquareWarning className="w-4 h-4 text-rose-400 shrink-0" />
                          <span>Tell us what went wrong during your journey or booking experience so we can make MetroConnect better.</span>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3.5">
                          <div>
                            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                              Your Name (Optional)
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. Aarav Sharma"
                              value={complaintData.name}
                              onChange={(e) => setComplaintData({ ...complaintData, name: e.target.value })}
                              className="w-full bg-slate-800/70 border border-slate-700 rounded-xl py-2.5 px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-400"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                              Ticket ID or Train No. (Optional)
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. MTR-9901-ACTIVE or 22436"
                              value={complaintData.ticketOrTrain}
                              onChange={(e) => setComplaintData({ ...complaintData, ticketOrTrain: e.target.value })}
                              className="w-full bg-slate-800/70 border border-slate-700 rounded-xl py-2.5 px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-400 font-mono uppercase"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                            Issue Category
                          </label>
                          <select
                            value={complaintData.category}
                            onChange={(e) => setComplaintData({ ...complaintData, category: e.target.value })}
                            className="w-full bg-slate-800/70 border border-slate-700 rounded-xl py-3 px-3.5 text-sm text-white focus:outline-none focus:border-rose-400"
                          >
                            <option value="Cleanliness & Coach Hygiene">Cleanliness & Coach Hygiene</option>
                            <option value="Train Delay & Schedule">Train Delay & Schedule</option>
                            <option value="Ticket Booking & QR Gate Scanner">Ticket Booking & QR Gate Scanner</option>
                            <option value="UPI Payment & OTP Verification">UPI Payment & OTP Verification</option>
                            <option value="AC / Seat / Coach Comfort">AC / Seat / Coach Comfort</option>
                            <option value="Station & Platform Facilities">Station & Platform Facilities</option>
                            <option value="Other Feedback">Other Feedback</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                            Your Complaint / Feedback <span className="text-rose-400">*</span>
                          </label>
                          <textarea
                            rows={4}
                            placeholder="Write your complaint or suggestion here..."
                            value={complaintData.message}
                            onChange={(e) => setComplaintData({ ...complaintData, message: e.target.value })}
                            className="w-full bg-slate-800/70 border border-slate-700 rounded-2xl p-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-400 resize-none"
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                          <button
                            type="button"
                            onClick={handleModalBack}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold transition-colors"
                          >
                            <ArrowLeft className="w-4 h-4 text-cyan-400" /> Back
                          </button>
                          <button
                            type="submit"
                            className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-slate-950 font-extrabold text-xs tracking-wide transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(244,63,94,0.3)]"
                          >
                            <Send className="w-4 h-4" /> Submit Complaint
                          </button>
                        </div>
                      </form>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-6 rounded-3xl bg-gradient-to-b from-slate-800/90 to-slate-950 border border-emerald-500/45 text-center space-y-4 shadow-2xl"
                      >
                        <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center mx-auto">
                          <CheckCircle className="w-8 h-8 text-emerald-400" />
                        </div>
                        <p className="text-[11px] font-mono uppercase tracking-widest text-cyan-300">
                          Reference ID: {submittedComplaints[0]?.id || 'CMP-2026'}
                        </p>
                        <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
                          sorry! i will surely try to improve it .Thank You! for your feedback
                        </h3>
                        <p className="text-xs text-slate-400 max-w-md mx-auto">
                          Your note under <span className="text-slate-200 font-semibold">{complaintData.category}</span> has been logged with our rail operations team.
                        </p>

                        <div className="flex flex-wrap justify-center gap-3 pt-3">
                          <button
                            type="button"
                            onClick={() => {
                              playUiSound('click');
                              setComplaintSubmitted(false);
                              setComplaintData({
                                name: '',
                                ticketOrTrain: '',
                                category: 'Cleanliness & Coach Hygiene',
                                message: ''
                              });
                            }}
                            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-bold transition-colors"
                          >
                            Submit Another Complaint
                          </button>
                          <button
                            type="button"
                            onClick={closeModals}
                            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 text-xs font-extrabold transition-colors"
                          >
                            Back to Dashboard
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {submittedComplaints.length > 0 && (
                      <div className="pt-4 border-t border-slate-800 space-y-2.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Recent Submitted Feedback ({submittedComplaints.length})
                        </p>
                        <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                          {submittedComplaints.map((item) => (
                            <div key={item.id} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
                              <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                                <span className="text-rose-300 font-bold">{item.id} • {item.category}</span>
                                <span className="text-slate-500">{item.time}</span>
                              </div>
                              <p className="text-slate-300">{item.message}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Toast */}
      <AnimatePresence>
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Unexpected rendering error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0d1117] text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-slate-900 border border-rose-500/40 p-6 text-center space-y-3">
            <h2 className="text-lg font-bold text-rose-400">MetroConnect Recovery</h2>
            <p className="text-xs text-slate-400 font-mono">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
            >
              Reload Interface
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <MetroConnectMain />
    </AppErrorBoundary>
  );
}