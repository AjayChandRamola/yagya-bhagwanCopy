import { Ionicons } from '@expo/vector-icons';
import { AVPlaybackStatus, ResizeMode, Video } from 'expo-av';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { LinearGradient } from 'expo-linear-gradient';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Dimensions,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { Card, Chip, IconButton, useTheme } from 'react-native-paper';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface YagnaStream {
  id: string;
  title: string;
  description: string;
  streamUrl: string;
  isLive: boolean;
  viewers: number;
  duration: string;
  priest: string;
  location: string;
  type: 'Havan' | 'Puja' | 'Aarti' | 'Kirtan';
}

const mockStreams: YagnaStream[] = [
  {
    id: '1',
    title: 'Morning Ganga Aarti',
    description: 'Sacred morning prayers by the Ganges',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    isLive: true,
    viewers: 1250,
    duration: '2h 30m',
    priest: 'Pandit Ram Sharma',
    location: 'Haridwar, Uttarakhand',
    type: 'Aarti'
  },
  {
    id: '2',
    title: 'Evening Havan Ceremony',
    description: 'Sacred fire ceremony for peace and prosperity',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    isLive: true,
    viewers: 890,
    duration: '1h 45m',
    priest: 'Pandit Krishna Das',
    location: 'Varanasi, Uttar Pradesh',
    type: 'Havan'
  },
  {
    id: '3',
    title: 'Special Puja for New Year',
    description: 'Blessings for the upcoming year',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    isLive: false,
    viewers: 0,
    duration: '3h 15m',
    priest: 'Pandit Suresh Kumar',
    location: 'Rishikesh, Uttarakhand',
    type: 'Puja'
  }
];

export default function LiveYagnaScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [selectedStream, setSelectedStream] = useState<YagnaStream | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<Video>(null);
  const [isControlsVisible, setIsControlsVisible] = useState(true);
  
  const controlsOpacity = useSharedValue(1);
  const videoScale = useSharedValue(1);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      if (selectedStream) {
        activateKeepAwakeAsync();
      } else {
        deactivateKeepAwake();
      }
      
      return () => {
        deactivateKeepAwake();
      };
    }
  }, [selectedStream]);

  const toggleFullscreen = async () => {
    if (isFullscreen) {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
      setIsFullscreen(false);
      videoScale.value = withSpring(1);
    } else {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
      setIsFullscreen(true);
      videoScale.value = withSpring(1.1);
    }
  };

  const handlePlayPause = async () => {
    if (videoRef.current) {
      if (isPlaying) {
        await videoRef.current.pauseAsync();
      } else {
        await videoRef.current.playAsync();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVideoStatusUpdate = (status: AVPlaybackStatus) => {
    if (status.isLoaded) {
      setIsPlaying(status.isPlaying);
      setCurrentTime(status.positionMillis || 0);
      setDuration(status.durationMillis || 0);
    }
  };

  const formatTime = (milliseconds: number) => {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const animatedVideoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: videoScale.value }],
  }));

  const animatedControlsStyle = useAnimatedStyle(() => ({
    opacity: controlsOpacity.value,
  }));

  const toggleControls = () => {
    if (isControlsVisible) {
      controlsOpacity.value = withTiming(0, { duration: 300 });
      setIsControlsVisible(false);
    } else {
      controlsOpacity.value = withTiming(1, { duration: 300 });
      setIsControlsVisible(true);
    }
  };

  const renderVideoPlayer = () => {
    if (!selectedStream) return null;

    return (
      <Animated.View style={[styles.videoContainer, animatedVideoStyle]}>
        <TouchableOpacity 
          style={styles.videoTouchable}
          onPress={toggleControls}
          activeOpacity={1}
        >
          <Video
            ref={videoRef}
            style={styles.video}
            source={{ uri: selectedStream.streamUrl }}
            useNativeControls={false}
            resizeMode={ResizeMode.CONTAIN}
            isLooping={false}
            shouldPlay={isPlaying}
            onPlaybackStatusUpdate={handleVideoStatusUpdate}
          />
          
          <Animated.View style={[styles.videoOverlay, animatedControlsStyle]}>
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.7)']}
              style={styles.videoGradient}
            >
              <View style={styles.videoControls}>
                <View style={styles.videoInfo}>
                  <Text style={styles.videoTitle}>{selectedStream.title}</Text>
                  <Text style={styles.videoDescription}>{selectedStream.description}</Text>
                </View>
                
                <View style={styles.controlButtons}>
                  <IconButton
                    icon={isPlaying ? 'pause' : 'play'}
                    iconColor="white"
                    size={32}
                    onPress={handlePlayPause}
                  />
                  <IconButton
                    icon={isFullscreen ? 'fullscreen-exit' : 'fullscreen'}
                    iconColor="white"
                    size={32}
                    onPress={toggleFullscreen}
                  />
                </View>
              </View>
              
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { width: `${(currentTime / duration) * 100}%` }
                    ]} 
                  />
                </View>
                <Text style={styles.timeText}>
                  {formatTime(currentTime)} / {formatTime(duration)}
                </Text>
              </View>
            </LinearGradient>
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderStreamCard = (stream: YagnaStream) => (
    <Card 
      key={stream.id} 
      style={[styles.streamCard, { backgroundColor: theme.colors.surface }]}
      onPress={() => setSelectedStream(stream)}
    >
      <Card.Cover 
        source={{ uri: 'https://picsum.photos/400/200' }} 
        style={styles.cardCover}
      />
      <Card.Content style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
            {stream.title}
          </Text>
          <Chip 
            icon={stream.isLive ? 'circle' : 'clock'}
            style={[
              styles.liveChip,
              { backgroundColor: stream.isLive ? '#FF4444' : theme.colors.surfaceVariant }
            ]}
            textStyle={{ color: 'white' }}
          >
            {stream.isLive ? 'LIVE' : 'SCHEDULED'}
          </Chip>
        </View>
        
        <Text style={[styles.cardDescription, { color: theme.colors.onSurfaceVariant }]}>
          {stream.description}
        </Text>
        
        <View style={styles.cardFooter}>
          <View style={styles.cardInfo}>
            <Ionicons name="person" size={16} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.cardText, { color: theme.colors.onSurfaceVariant }]}>
              {stream.priest}
            </Text>
          </View>
          <View style={styles.cardInfo}>
            <Ionicons name="location" size={16} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.cardText, { color: theme.colors.onSurfaceVariant }]}>
              {stream.location}
            </Text>
          </View>
          {stream.isLive && (
            <View style={styles.cardInfo}>
              <Ionicons name="eye" size={16} color={theme.colors.primary} />
              <Text style={[styles.cardText, { color: theme.colors.primary }]}>
                {stream.viewers.toLocaleString()} viewers
              </Text>
            </View>
          )}
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {selectedStream ? (
        <View style={styles.videoScreen}>
          {renderVideoPlayer()}
          <View style={[styles.videoHeader, { paddingTop: insets.top + 10 }]}>
            <IconButton
              icon="arrow-left"
              iconColor="white"
              size={28}
              onPress={() => setSelectedStream(null)}
            />
            <Text style={styles.videoHeaderTitle}>{selectedStream.title}</Text>
            <IconButton
              icon="share"
              iconColor="white"
              size={28}
              onPress={() => Alert.alert('Share', 'Share functionality coming soon!')}
            />
          </View>
        </View>
      ) : (
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 20 }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={[styles.headerTitle, { color: theme.colors.onBackground }]}>
              Live Yagna Ceremonies
            </Text>
            <Text style={[styles.headerSubtitle, { color: theme.colors.onSurfaceVariant }]}>
              Experience the divine energy of sacred ceremonies
            </Text>
          </View>

          <View style={styles.streamsContainer}>
            {mockStreams.map(renderStreamCard)}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'Mukta_700Bold',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: 'Mukta_400Regular',
    lineHeight: 24,
  },
  streamsContainer: {
    gap: 16,
  },
  streamCard: {
    elevation: 4,
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardCover: {
    height: 200,
  },
  cardContent: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'Mukta_600SemiBold',
    flex: 1,
    marginRight: 12,
  },
  liveChip: {
    height: 28,
  },
  cardDescription: {
    fontSize: 14,
    fontFamily: 'Mukta_400Regular',
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    gap: 8,
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardText: {
    fontSize: 14,
    fontFamily: 'Mukta_400Regular',
  },
  videoScreen: {
    flex: 1,
    backgroundColor: 'black',
  },
  videoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  videoTouchable: {
    flex: 1,
  },
  video: {
    flex: 1,
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
  },
  videoGradient: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 20,
  },
  videoControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  videoInfo: {
    flex: 1,
    marginRight: 16,
  },
  videoTitle: {
    fontSize: 20,
    fontFamily: 'Mukta_700Bold',
    color: 'white',
    marginBottom: 4,
  },
  videoDescription: {
    fontSize: 14,
    fontFamily: 'Mukta_400Regular',
    color: 'rgba(255,255,255,0.8)',
  },
  controlButtons: {
    flexDirection: 'row',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF6B35',
    borderRadius: 2,
  },
  timeText: {
    fontSize: 12,
    fontFamily: 'Mukta_400Regular',
    color: 'white',
    minWidth: 80,
  },
  videoHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    zIndex: 10,
  },
  videoHeaderTitle: {
    fontSize: 18,
    fontFamily: 'Mukta_600SemiBold',
    color: 'white',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
});