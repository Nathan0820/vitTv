// The stations. Each one plays its programs in order, then starts again.
// Colors come from a TV test card, and are reused on the "no signal" screen.
// Leave programs empty ([]) to take a channel off air.
export const channels = [
  {
    id: 1, name: 'Ad Break', genre: '80s commercials', color: '#ebe5d6',
    programs: [
      { title: 'One Hour of 80s Commercials', videoId: 'tgoUa2wWvAQ' },
      { title: '80s Daytime Commercials', videoId: '4xj7QQ7VKtw' },
      { title: 'Mid-80s Commercials', videoId: 'l9kPJrpMsIk' },
      { title: '80s Commercials Vol. 609', videoId: 'WaOdnWFH_GU' },
      { title: '70s & 80s Christmas Commercials', videoId: '4q30XrLNkKw' },
    ],
  },
  {
    id: 2, name: 'Newsline', genre: 'News', color: '#f2d13c',
    programs: [
      { title: 'CBS Evening News, March 1978', videoId: '2OVny9f3TIk' },
      { title: 'NBC Nightly News, November 1980', videoId: '9B2G1rzwQJQ' },
      { title: 'ABC News, February 1980', videoId: 'MOlQ872GE7E' },
      { title: 'British Pathé: A Year to Remember, 1960', videoId: '3fAprbrkHXE' },
    ],
  },
  {
    id: 3, name: 'Treehouse', genre: 'Kids', color: '#4fd0d3',
    programs: [
      { title: 'Mister Rogers: How People Make Crayons', videoId: 'PcoAZGb4h5g' },
      { title: 'Sesame Street: Elmo and Alan Play School', videoId: 'ASD3mXipu3o' },
      { title: 'Reading Rainbow: Give a Mouse a Cookie', videoId: 'jpx_Vl4Rksk' },
    ],
  },
  {
    id: 4, name: 'Toon Time', genre: 'Cartoons', color: '#66cf62',
    programs: [
      { title: 'Popeye and Friends', videoId: '4WcY1XdoSX8' },
      { title: 'Cartoon Network, June 2004', videoId: 'QAPtRER6YGw' },
      { title: 'Superman, 1940s', videoId: 'u92t2pNOoqM' },
      { title: "Cartoon Network New Year's Eve", videoId: 'NAWOdnuDBBU' },
    ],
  },
  {
    id: 5, name: 'The Easel', genre: 'Art', color: '#ea72d2',
    programs: [
      { title: 'Bob Ross: The Grandeur of Summer', videoId: 'mT0RNrTDHkI' },
      { title: 'Bob Ross: Towering Peaks', videoId: '1s58rW0_LN4' },
      { title: 'Bob Ross: Winter Night', videoId: '8ysFkNYwhAE' },
    ],
  },
  {
    id: 6, name: 'Quiz Box', genre: 'Game shows', color: '#ff6f5b',
    programs: [
      { title: 'Match Game 1973', videoId: 'VFxspObaHOw' },
      { title: 'Super Password', videoId: 'hZQxn_4Hl-g' },
      { title: 'Card Sharks', videoId: 'YhcWXcW5UCs' },
      { title: "What's My Line? 1970", videoId: '4jV5mo_5ecE' },
    ],
  },
  {
    id: 7, name: 'Jukebox', genre: 'Music', color: '#86a2ff',
    programs: [
      { title: 'The Very First Two Hours of MTV', videoId: 'PJtiPRDIqtI' },
      { title: 'The Ed Sullivan Show', videoId: '6eDkpUieJTc' },
      { title: 'Soul Train, April 1974', videoId: '4PmfNubUkms' },
    ],
  },
  {
    id: 8, name: 'Skywatch', genre: 'Weather', color: '#f59c40',
    programs: [
      { title: 'The Weather Channel, 90s', videoId: 'pbw85r5pa_Q' },
      { title: 'The Weather Channel, 1989', videoId: '9Otxzzg8j0Y' },
      { title: 'The Weather Channel, June 1986', videoId: 'LVE4l917W-w' },
    ],
  },
  {
    id: 9, name: 'Wild Side', genre: 'Nature', color: '#c3e25a',
    programs: [
      { title: 'Wild Kingdom: Dangerous Moments', videoId: 'zGMf4QQdI9c' },
      { title: 'Wild Kingdom: The Giant Armadillo', videoId: 'ZbwLSmwlXmc' },
      { title: 'Wild Kingdom: Where the Crocodile Is King', videoId: 'BfZiMBsDyKE' },
    ],
  },
  {
    id: 10, name: 'Golden Ads', genre: '50s & 60s commercials', color: '#c9a2ff',
    programs: [
      { title: '50s & 60s Animated Commercials', videoId: '4CgZgCEfYgE' },
      { title: '50s & 60s Commercial Collection', videoId: '-1j8bGrh0F8' },
      { title: '50s Commercials', videoId: 'K3w2Gon-D1k' },
    ],
  },
  {
    id: 11, name: 'Byte TV', genre: 'Computers & games', color: '#dba878',
    programs: [
      { title: 'Computer Chronicles: Games, 1985', videoId: '7PH7ifJKJpU' },
      { title: '80s Video Game Commercials', videoId: 'K-qhnh-KRgw' },
      { title: 'Computer Chronicles: Consoles, 1990', videoId: 'kUB8dr_Kqf4' },
    ],
  },
  {
    id: 12, name: 'Midnight Movies', genre: 'Classic films', color: '#a3b9c4',
    programs: [
      { title: 'Charade, 1963', videoId: 'VhGNhwOtbVs' },
      { title: 'House on Haunted Hill, 1959', videoId: '09w7isSx650' },
    ],
  },
]
