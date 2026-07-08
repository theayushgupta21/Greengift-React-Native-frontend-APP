import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../../theme';
import { Header } from '../../components/Header';
import { ProductCard } from '../../components/ProductCard';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { useStore } from '../../store/useStore';
import { MOCK_SEED_BALLS, MOCK_MISSION_DRIVES, MOCK_LEADERBOARD } from '../../data/mockData';

export default function MissionScreen() {
  const { language, user, joinedDrives, toggleJoinDrive } = useStore();
  const [activeSection, setActiveSection] = useState<'drives' | 'leaderboard' | 'seedballs'>('seedballs');

  const translations = {
    en: {
      title: 'Green India Mission',
      subtitle: 'Be the change. Help us grow forests, restore ecosystems, and save carbon.',
      statsTitle: 'Community Impact',
      joinedText: 'JOINED',
      joinText: 'JOIN DRIVE',
      volunteers: 'volunteers',
      leaderboard: 'Leaderboard 🏆',
      volunteerDrives: 'Plantation Drives 📍',
      seedBallsTitle: 'Seed Balls Market 🌱',
      seedBallsSubtitle: 'Buy seed balls, throw them in vacant spaces, let rain grow forests!',
      carbonTitle: 'Carbon offset',
      treesTitle: 'Total Trees',
      pointsTitle: 'Eco Points',
      communityImpact: 'Total community forest contributions:',
    },
    hi: {
      title: 'ग्रीन इंडिया मिशन',
      subtitle: 'बदलाव बनें। जंगलों को उगाने, पर्यावरण को बचाने और कार्बन घटाने में मदद करें।',
      statsTitle: 'सामुदायिक प्रभाव',
      joinedText: 'शामिल हुए',
      joinText: 'ड्राइव में जुड़ें',
      volunteers: 'स्वयंसेवक',
      leaderboard: 'लीडरबोर्ड 🏆',
      volunteerDrives: 'वृक्षारोपण अभियान 📍',
      seedBallsTitle: 'सीड बॉल मार्केट 🌱',
      seedBallsSubtitle: 'सीड बॉल खरीदें, उन्हें खाली जमीन पर फेंकें, बारिश से जंगल उगेंगे!',
      carbonTitle: 'कार्बन ऑफसेट',
      treesTitle: 'कुल पेड़',
      pointsTitle: 'ईको पॉइंट्स',
      communityImpact: 'कुल सामुदायिक वन योगदान:',
    },
  };

  const t = translations[language] || translations.en;

  const handleJoinDrive = (driveId: string, driveTitle: string) => {
    const isJoined = joinedDrives.includes(driveId);
    toggleJoinDrive(driveId);
    
    if (!isJoined) {
      Alert.alert(
        language === 'hi' ? 'ड्राइव में शामिल हुए!' : 'Joined Drive!',
        language === 'hi'
          ? `आप "${driveTitle}" में सफलतापूर्वक पंजीकृत हो गए हैं। विवरण आपके फ़ोन पर भेज दिया गया है।`
          : `You have registered successfully for "${driveTitle}". Details sent to your phone.`
      );
    } else {
      Alert.alert(
        language === 'hi' ? 'ड्राइव छोड़ी!' : 'Left Drive',
        language === 'hi' ? 'आप इस ड्राइव से बाहर हो गए हैं।' : 'You have cancelled your registration for this drive.'
      );
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Green India Mission" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Banner with Earth Image */}
        <View style={styles.bannerContainer}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&auto=format&fit=crop' }}
            style={styles.bannerImage}
            contentFit="cover"
          />
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerTitle}>{t.title}</Text>
            <Text style={styles.bannerSubtitle}>{t.subtitle}</Text>
          </View>
        </View>

        {/* Community Afforestation Stats Card */}
        <View style={[styles.impactCard, SHADOWS.medium]}>
          <Text style={styles.impactTitle}>{t.statsTitle}</Text>
          <Text style={styles.impactSubText}>{t.communityImpact}</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <MaterialCommunityIcons name="tree" size={28} color={COLORS.primary} />
              <Text style={styles.statNum}>14,842</Text>
              <Text style={styles.statLabel}>{language === 'hi' ? 'पेड़ लगाए' : 'Trees Planted'}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <MaterialCommunityIcons name="leaf" size={28} color="#FFC857" />
              <Text style={styles.statNum}>22.4 Ton</Text>
              <Text style={styles.statLabel}>{t.carbonTitle}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <MaterialCommunityIcons name="trophy-outline" size={28} color="#3F51B5" />
              <Text style={styles.statNum}>74,210</Text>
              <Text style={styles.statLabel}>{t.pointsTitle}</Text>
            </View>
          </View>
        </View>

        {/* Section Navigation Tabs */}
        <View style={styles.tabNavRow}>
          <TouchableOpacity
            style={[styles.navTab, activeSection === 'seedballs' && styles.navTabActive]}
            onPress={() => setActiveSection('seedballs')}
          >
            <Text style={[styles.navTabText, activeSection === 'seedballs' && styles.navTabTextActive]}>
              {language === 'hi' ? 'सीड बॉल्स' : 'Seed Balls'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.navTab, activeSection === 'drives' && styles.navTabActive]}
            onPress={() => setActiveSection('drives')}
          >
            <Text style={[styles.navTabText, activeSection === 'drives' && styles.navTabTextActive]}>
              {language === 'hi' ? 'अभियान' : 'Drives'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.navTab, activeSection === 'leaderboard' && styles.navTabActive]}
            onPress={() => setActiveSection('leaderboard')}
          >
            <Text style={[styles.navTabText, activeSection === 'leaderboard' && styles.navTabTextActive]}>
              {language === 'hi' ? 'लीडरबोर्ड' : 'Leaderboard'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* SEED BALL MARKETPLACE */}
        {activeSection === 'seedballs' && (
          <View style={styles.sectionBody}>
            <Text style={styles.sectionTitle}>{t.seedBallsTitle}</Text>
            <Text style={styles.sectionDesc}>{t.seedBallsSubtitle}</Text>

            <View style={styles.seedBallsGrid}>
              {MOCK_SEED_BALLS.map(ball => (
                <View key={ball.id} style={styles.seedBallProductWrapper}>
                  <ProductCard product={ball} horizontal={true} />
                </View>
              ))}
            </View>
          </View>
        )}

        {/* VOLUNTEER DRIVES */}
        {activeSection === 'drives' && (
          <View style={styles.sectionBody}>
            <Text style={styles.sectionTitle}>{t.volunteerDrives}</Text>
            
            {MOCK_MISSION_DRIVES.map(drive => {
              const isJoined = joinedDrives.includes(drive.id);
              return (
                <Card key={drive.id} style={styles.driveCard} elevation="light" bordered>
                  <Image source={{ uri: drive.image }} style={styles.driveImg} />
                  <View style={styles.driveDetails}>
                    <Text style={styles.driveDate}>{drive.date}</Text>
                    <Text style={styles.driveTitle}>{drive.title}</Text>
                    
                    <View style={styles.locationRow}>
                      <MaterialCommunityIcons name="map-marker" size={14} color={COLORS.primary} />
                      <Text style={styles.locationText}>{drive.location}</Text>
                    </View>

                    <Text style={styles.driveDesc}>{drive.description}</Text>

                    <View style={styles.driveActionRow}>
                      <View style={styles.volunteerCountRow}>
                        <MaterialCommunityIcons name="account-group-outline" size={18} color={COLORS.textSecondary} />
                        <Text style={styles.volunteerCountText}>
                          {drive.volunteersCount + (isJoined ? 1 : 0)} {t.volunteers}
                        </Text>
                      </View>

                      <TouchableOpacity
                        style={[styles.joinBtn, isJoined && styles.joinedBtn]}
                        onPress={() => handleJoinDrive(drive.id, drive.title)}
                      >
                        <Text style={[styles.joinBtnText, isJoined && styles.joinedBtnText]}>
                          {isJoined ? t.joinedText : t.joinText}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </Card>
              );
            })}
          </View>
        )}

        {/* COMMUNITY LEADERBOARD */}
        {activeSection === 'leaderboard' && (
          <View style={styles.sectionBody}>
            <Text style={styles.sectionTitle}>{t.leaderboard}</Text>

            <View style={styles.leaderboardList}>
              {MOCK_LEADERBOARD.map((item, idx) => {
                const isCurrentUser = idx === 3; // mock current user rank
                return (
                  <View
                    key={item.id}
                    style={[
                      styles.leaderboardRow,
                      isCurrentUser && styles.leaderboardRowSelf,
                      SHADOWS.light,
                    ]}
                  >
                    {/* Rank Badge */}
                    <View style={styles.rankBadgeContainer}>
                      {idx === 0 ? (
                        <MaterialCommunityIcons name="crown" size={24} color="#FFD700" />
                      ) : idx === 1 ? (
                        <MaterialCommunityIcons name="crown" size={22} color="#C0C0C0" />
                      ) : idx === 2 ? (
                        <MaterialCommunityIcons name="crown" size={20} color="#CD7F32" />
                      ) : (
                        <Text style={styles.rankNumText}>{idx + 1}</Text>
                      )}
                    </View>

                    {/* Avatar */}
                    <Image source={{ uri: item.avatar }} style={styles.leaderboardAvatar} />

                    {/* User Name */}
                    <View style={styles.leaderboardNameBox}>
                      <Text style={[styles.leaderboardName, isCurrentUser && styles.leaderboardNameTextSelf]}>
                        {item.name} {isCurrentUser && '(You)'}
                      </Text>
                      <Text style={styles.leaderboardScore}>
                        🌱 {item.treesPlanted} Trees planted
                      </Text>
                    </View>

                    {/* Points */}
                    <View style={styles.pointsBadge}>
                      <Text style={styles.pointsText}>{item.points} pts</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Badges / Achievements list */}
        <View style={[styles.sectionBody, { marginBottom: SPACING.xl }]}>
          <Text style={styles.sectionTitle}>{language === 'hi' ? 'अचीवमेंट्स और बैज 🏅' : 'Badges & Achievements 🏅'}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.badgesScroll}>
            {user.badges.map(badge => (
              <View key={badge.id} style={[styles.badgeItemCard, SHADOWS.light]}>
                <View style={styles.badgeIconCircle}>
                  <MaterialCommunityIcons
                    name={badge.icon as any}
                    size={32}
                    color={COLORS.primary}
                  />
                </View>
                <Text style={styles.badgeNameText}>{badge.name}</Text>
                <Text style={styles.badgeDescText}>{badge.description}</Text>
                <Text style={styles.badgeUnlockedAt}>Unlocked: {badge.unlockedAt}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: SPACING.xl,
  },
  bannerContainer: {
    height: 160,
    position: 'relative',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(27, 67, 50, 0.7)',
    padding: SPACING.md,
    justifyContent: 'center',
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  bannerSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: SPACING.xs,
    lineHeight: 18,
  },
  impactCard: {
    backgroundColor: COLORS.card,
    margin: SPACING.md,
    borderRadius: SIZES.radiusLg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: -20, // overlapping banner
  },
  impactTitle: {
    ...TYPOGRAPHY.h2,
    fontSize: 16,
    color: COLORS.text,
  },
  impactSubText: {
    ...TYPOGRAPHY.bodySecondary,
    fontSize: 12,
    marginBottom: SPACING.md,
  },
  statsGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statNum: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
  statLabel: {
    ...TYPOGRAPHY.caption,
    fontSize: 10,
    marginTop: 2,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 45,
    backgroundColor: COLORS.border,
  },
  tabNavRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.md,
    borderRadius: SIZES.radiusMd,
    padding: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  navTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderRadius: SIZES.radiusMd - 2,
  },
  navTabActive: {
    backgroundColor: COLORS.primary,
  },
  navTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  navTabTextActive: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  sectionBody: {
    marginTop: SPACING.lg,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h2,
    fontSize: 18,
    marginHorizontal: SPACING.md,
    marginBottom: 4,
  },
  sectionDesc: {
    ...TYPOGRAPHY.bodySecondary,
    fontSize: 12,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  seedBallsGrid: {
    paddingHorizontal: SPACING.md,
  },
  seedBallProductWrapper: {
    marginBottom: SPACING.sm,
  },
  driveCard: {
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    borderRadius: SIZES.radiusLg,
    overflow: 'hidden',
    padding: 0, // override Card padding
  },
  driveImg: {
    width: '100%',
    height: 130,
  },
  driveDetails: {
    padding: SPACING.md,
  },
  driveDate: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  driveTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    color: COLORS.text,
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  locationText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginLeft: 4,
  },
  driveDesc: {
    ...TYPOGRAPHY.bodySecondary,
    fontSize: 12,
    marginTop: SPACING.sm,
    lineHeight: 18,
  },
  driveActionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.md,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingTop: SPACING.sm,
  },
  volunteerCountRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  volunteerCountText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginLeft: 6,
  },
  joinBtn: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1.2,
    borderColor: COLORS.primary,
  },
  joinedBtn: {
    backgroundColor: COLORS.primary,
  },
  joinBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  joinedBtnText: {
    color: COLORS.white,
  },
  leaderboardList: {
    paddingHorizontal: SPACING.md,
  },
  leaderboardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMd,
    padding: SPACING.sm + 2,
    marginBottom: SPACING.sm,
    borderWidth: 1.2,
    borderColor: COLORS.border,
  },
  leaderboardRowSelf: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  rankBadgeContainer: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankNumText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
  },
  leaderboardAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginLeft: SPACING.xs,
  },
  leaderboardNameBox: {
    marginLeft: SPACING.sm,
    flex: 1,
  },
  leaderboardName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  leaderboardNameTextSelf: {
    color: COLORS.primary,
  },
  leaderboardScore: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  pointsBadge: {
    backgroundColor: '#ECEFF1',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pointsText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  badgesScroll: {
    paddingLeft: SPACING.md,
    paddingRight: SPACING.sm,
    paddingTop: SPACING.sm,
  },
  badgeItemCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1.2,
    borderColor: COLORS.border,
    borderRadius: SIZES.radiusLg,
    padding: SPACING.md,
    width: 170,
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  badgeIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  badgeNameText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },
  badgeDescText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 2,
    height: 34,
  },
  badgeUnlockedAt: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: SPACING.xs,
    textTransform: 'uppercase',
  },
});
