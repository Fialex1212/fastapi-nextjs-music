"use client"

import React, { useState } from 'react'
import FollowingList from '../FollowingList'

const Library = () => {

    const [isFollowing, setIsFollowing] = useState([])


  return (
    <div className="container flex flex-col justify-center items-center gap-6" >
      Library
      <div>
        Recently played
      </div>
      <div>
        Likes
      </div>
      <div>
        Playlists
      </div>
      <div>
        Albums
      </div>
      <div>
        <FollowingList />
      </div>
    </div>
  )
}

export default Library
