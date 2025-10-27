import { View, Text, Image } from 'react-native'
import React from 'react'
import images from '@/constants/ImageMap'

const ArtistRecomendetion = () => {
  return (
    <View className='px-5'>
      <Text className='text-gray-50 text-2xl '>Artist Recomendetion</Text>
      <View className='w-full flex flex-row items-center gap-5 mt-5 bg-gray-900 rounded-xl overflow-hidden'>
        <Image source={images["road"]} className='w-40 h-30' />
        <View>
          <Text className='text-gray-50 text-xl'>All of us</Text>
          <Text className='text-gray-50 text-gray-400'>playlists</Text>
        </View>
      </View>
    </View>
  )
}

export default ArtistRecomendetion