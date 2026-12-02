// Single source of truth. Edit here only.
export const TZ='Asia/Kolkata', TZ_OFFSET='+05:30'
export const wedding={
  groom:'Mohammad Sajid', bride:'Naziya Parveen',
  groomFather:'Shaikh Haji Zahid Haji Ayyub', brideFather:'Shaikh Sajid Shaikh Ishaaq',
  nana:{heading:'Blessings from Nana Ji',name:'Nana Ji',relation:'Maternal Grandfather of Mohammad Sajid',photo:'/images/nana-ji-dots.png',photoColor:'/images/nana-ji-color.jpg',dua:'May Allah fill your life together with love, mercy and barakah. My duas are always with you both.'},
  audio:'/audio/wedding-nasheed.mp3', audioTitle:'Wedding Nasheed', audioArtist:'Muhammad Al Muqit',
  video:{desktop:'/videos/wedding-film.mp4',mobile:'/videos/wedding-film-mobile.mp4',poster:'/images/wedding-poster.webp',ambient:'/videos/florals.mp4',ambientMobile:'/videos/florals-mobile.mp4',stage:'/images/stage.webp'},
  wedding:{title:'Wedding Celebration',isoDate:'2027-01-07',time24:'12:00',dateLabel:'7 January 2027',timeLabel:'12:00 PM',venue:'Tiiki Hall',
    address:'523/14/36, Aqsa Nagar, Mehrun, Rampeth, Jalgaon, Maharashtra 425003',
    maps:'https://www.google.com/maps/search/?api=1&query=Tiiki+Hall,+523/14/36,+Aqsa+Nagar,+Mehrun,+Rampeth,+Jalgaon,+Maharashtra+425003'},
  walima:{title:'Walima Night',isoDate:'2027-01-08',time24:'19:00',dateLabel:'8 January 2027',timeLabel:'7:00 PM',venue:'Chishtiya Hall',
    address:'Plot No. 1, Chishtiya Hall, Chishtiya Park, near Usmaniya Park, Shivaji Nagar, Jalgaon, Maharashtra 42500',
    maps:'https://maps.google.com/maps?cid=3132010145656990424'},
  invitation:['With the blessings of Almighty Allah, our families are delighted to invite you to celebrate a beautiful new beginning in the lives of Mohammad Sajid and Naziya Parveen.','Your presence, heartfelt duas and blessings would mean the world to our families. We would be truly honoured to have you share these precious moments of happiness with us.'],
  blessings:['May Allah bless this beautiful union with endless love, happiness, mercy and togetherness.','We look forward to celebrating these precious moments with you.','Your presence and duas will make our celebration even more special.'],
  shareText:'Assalamu Alaikum! You are warmly invited to the wedding of Mohammad Sajid & Naziya Parveen — Wedding on 7 January 2027 and Walima on 8 January 2027, Jalgaon. Your presence and duas mean the world to us.',
  // Set endpoint (Google Apps Script / Formspree / own API) to store RSVPs. Empty = nothing is stored.
  rsvp:{endpoint:'',whatsappNumber:'',maxGuests:10},
}
export const eventTime=e=>new Date(`${e.isoDate}T${e.time24}:00${TZ_OFFSET}`).getTime()
