import { Ionicons } from '@expo/vector-icons';
import { AVPlaybackStatus, ResizeMode, Video } from 'expo-av';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { LinearGradient } from 'expo-linear-gradient';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useEffect, useRef, useState } from 'react';
import {
    Dimensions,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { Chip, IconButton, Surface, useTheme } from 'react-native-paper';
import Animated, {
    FadeIn,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming
} from 'react-native-reanimated';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface LiveStream {
  id: string;
  title: string;
  streamUrl: string;
  isLive: boolean;
  viewers: number;
  quality: 'auto' | 'high' | 'medium' | 'low';
  chatEnabled: boolean;
  donationsEnabled: boolean;
}

interface LiveVideoPlayerProps {
  stream: LiveStream;
  onClose: () => void;
  onDonate?: () => void;
  onShare?: () => void;
}

export default function LiveVideoPlayer({ 
  stream, 
  onClose, 
  onDonate, 
  onShare 
}: LiveVideoPlayerProps) {
  const theme = useTheme();
  const videoRef = useRef<Video>(null);
  
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isControlsVisible, setIsControlsVisible] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);
  const [streamQuality, setStreamQuality] = useState(stream.quality);
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const [viewerCount, setViewerCount] = useState(stream.viewers);

  const controlsOpacity = useSharedValue(1);
  const qualityMenuOpacity = useSharedValue(0);
  const videoScale = useSharedValue(1);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      if (stream.isLive) {
        activateKeepAwakeAsync();
      } else {
        deactivateKeepAwake();
      }
    }

    // Simulate viewer count changes
    const interval = setInterval(() => {
      setViewerCount(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 5000);

    return () => {
      if (Platform.OS !== 'web') {
        deactivateKeepAwake();
      }
      clearInterval(interval);
    };
  }, [stream.isLive]);

  const toggleFullscreen = async () => {
    try {
      if (isFullscreen) {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
        setIsFullscreen(false);
        videoScale.value = withSpring(1);
      } else {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
        setIsFullscreen(true);
        videoScale.value = withSpring(1.05);
      }
    } catch (error) {
      console.error('Error toggling fullscreen:', error);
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
      setIsBuffering(status.isBuffering);
    }
  };

  const toggleControls = () => {
    if (isControlsVisible) {
      controlsOpacity.value = withTiming(0, { duration: 300 });
      setIsControlsVisible(false);
    } else {
      controlsOpacity.value = withTiming(1, { duration: 300 });
      setIsControlsVisible(true);
    }
  };

  const toggleQualityMenu = () => {
    setShowQualityMenu(!showQualityMenu);
    qualityMenuOpacity.value = withTiming(showQualityMenu ? 0 : 1, { duration: 200 });
  };

  const handleQualityChange = (quality: string) => {
    setStreamQuality(quality as any);
    setShowQualityMenu(false);
    qualityMenuOpacity.value = withTiming(0, { duration: 200 });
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

  const animatedQualityMenuStyle = useAnimatedStyle(() => ({
    opacity: qualityMenuOpacity.value,
    transform: [{ scale: qualityMenuOpacity.value }],
  }));

  const qualityOptions = [
    { label: 'Auto', value: 'auto' },
    { label: 'High (1080p)', value: 'high' },
    { label: 'Medium (720p)', value: 'medium' },
    { label: 'Low (480p)', value: 'low' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: 'black' }]}>
      <Animated.View style={[styles.videoContainer, animatedVideoStyle]}>
        <TouchableOpacity 
          style={styles.videoTouchable}
          onPress={toggleControls}
          activeOpacity={1}
        >
          <Video
            ref={videoRef}
            style={styles.video}
            source={{ uri: stream.streamUrl }}
            useNativeControls={false}
            resizeMode={ResizeMode.CONTAIN}
            isLooping={false}
            shouldPlay={isPlaying}
            onPlaybackStatusUpdate={handleVideoStatusUpdate}
          />
          
          {/* Buffering Indicator */}
          {isBuffering && (
            <View style={styles.bufferingContainer}>
              <Surface style={styles.bufferingSurface}>
                <Ionicons name="refresh" size={24} color={theme.colors.primary} />
                <Text style={[styles.bufferingText, { color: theme.colors.onSurface }]}>
                  Buffering...
                </Text>
              </Surface>
            </View>
          )}

          {/* Live Indicator */}
          {stream.isLive && (
            <View style={styles.liveIndicator}>
              <Chip 
                icon="circle"
                style={styles.liveChip}
                textStyle={styles.liveChipText}
              >
                LIVE
              </Chip>
            </View>
          )}

          {/* Viewer Count */}
          <View style={styles.viewerCount}>
            <Chip 
              icon="eye"
              style={[styles.viewerChip, { backgroundColor: 'rgba(0,0,0,0.7)' }]}
              textStyle={styles.viewerChipText}
            >
              {viewerCount.toLocaleString()}
            </Chip>
          </View>

          {/* Video Controls Overlay */}
          <Animated.View style={[styles.videoOverlay, animatedControlsStyle]}>
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.7)']}
              style={styles.videoGradient}
            >
              {/* Top Controls */}
              <View style={styles.topControls}>
                <View style={styles.topControlsLeft}>
                  <IconButton
                    icon="arrow-back"
                    iconColor="white"
                    size={28}
                    onPress={onClose}
                  />
                  <Text style={styles.streamTitle} numberOfLines={1}>
                    {stream.title}
                  </Text>
                </View>
                <View style={styles.topControlsRight}>
                  <IconButton
                    icon="share"
                    iconColor="white"
                    size={28}
                    onPress={onShare}
                  />
                  {stream.donationsEnabled && (
                    <IconButton
                      icon="heart"
                      iconColor="white"
                      size={28}
                      onPress={onDonate}
                    />
                  )}
                </View>
              </View>

              {/* Center Play/Pause Button */}
              <View style={styles.centerControls}>
                <IconButton
                  icon={isPlaying ? 'pause' : 'play'}
                  iconColor="white"
                  size={48}
                  onPress={handlePlayPause}
                  style={styles.playButton}
                />
              </View>

              {/* Bottom Controls */}
              <View style={styles.bottomControls}>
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

                <View style={styles.bottomControlsRight}>
                  <TouchableOpacity onPress={toggleQualityMenu} style={styles.qualityButton}>
                    <Text style={styles.qualityText}>{streamQuality.toUpperCase()}</Text>
                  </TouchableOpacity>
                  
                  <IconButton
                    icon={isFullscreen ? 'contract' : 'expand'}
                    iconColor="white"
                    size={28}
                    onPress={toggleFullscreen}
                  />
                </View>
              </View>
            </LinearGradient>
          </Animated.View>

          {/* Quality Menu */}
          {showQualityMenu && (
            <Animated.View 
              entering={FadeIn}
              style={[styles.qualityMenu, animatedQualityMenuStyle]}
            >
              <Surface style={styles.qualityMenuSurface}>
                {qualityOptions.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    onPress={() => handleQualityChange(option.value)}
                    style={[
                      styles.qualityOption,
                      {
                        backgroundColor: streamQuality === option.value 
                          ? theme.colors.primaryContainer 
                          : 'transparent'
                      }
                    ]}
                  >
                    <Text style={[
                      styles.qualityOptionText,
                      {
                        color: streamQuality === option.value 
                          ? theme.colors.onPrimaryContainer 
                          : theme.colors.onSurface
                      }
                    ]}>
                      {option.label}
                    </Text>
                    {streamQuality === option.value && (
                      <Ionicons name="checkmark" size={16} color={theme.colors.primary} />
                    )}
                  </TouchableOpacity>
                ))}
              </Surface>
            </Animated.View>
          )}
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  bufferingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bufferingSurface: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 12,
  },
  bufferingText: {
    fontSize: 16,
    fontFamily: 'Mukta_600SemiBold',
  },
  liveIndicator: {
    position: 'absolute',
    top: 20,
    left: 20,
  },
  liveChip: {
    backgroundColor: '#FF4444',
    height: 32,
  },
  liveChipText: {
    color: 'white',
    fontSize: 12,
    fontFamily: 'Mukta_700Bold',
  },
  viewerCount: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  viewerChip: {
    height: 32,
  },
  viewerChipText: {
    color: 'white',
    fontSize: 12,
    fontFamily: 'Mukta_600SemiBold',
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
    padding: 16,
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topControlsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  streamTitle: {
    fontSize: 16,
    fontFamily: 'Mukta_600SemiBold',
    color: 'white',
    marginLeft: 8,
    flex: 1,
  },
  topControlsRight: {
    flexDirection: 'row',
  },
  centerControls: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 24,
  },
  bottomControls: {
    gap: 12,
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
  bottomControlsRight: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qualityButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16,
    marginRight: 8,
  },
  qualityText: {
    fontSize: 12,
    fontFamily: 'Mukta_600SemiBold',
    color: 'white',
  },
  qualityMenu: {
    position: 'absolute',
    bottom: 80,
    right: 16,
    minWidth: 120,
  },
  qualityMenuSurface: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  qualityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  qualityOptionText: {
    fontSize: 14,
    fontFamily: 'Mukta_600SemiBold',
  },
});
