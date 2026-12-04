/*
 * XRG (X Resource Graph):  A system resource grapher for Mac OS X.
 * Copyright (C) 2002-2022 Gaucho Software, LLC.
 * You can view the complete license in the LICENSE file in the root
 * of the source tree.
 *
 * This program is free software; you can redistribute it and/or
 * modify it under the terms of the GNU General Public License
 * as published by the Free Software Foundation; either version 2
 * of the License, or (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program; if not, write to the Free Software
 * Foundation, Inc., 59 Temple Place - Suite 330, Boston, MA  02111-1307, USA.
 *
 */

//
//  XRGUpdateChecker.h
//
//  Checks this project's GitHub Releases for a newer version of XRG.
//

#import <Cocoa/Cocoa.h>

NS_ASSUME_NONNULL_BEGIN

/// The GitHub repository whose releases are checked.
extern NSString * const XRGUpdateRepository;

@interface XRGUpdateChecker : NSObject

+ (instancetype)sharedChecker;

/// Compares dotted version strings numerically ("3.10" is later than "3.9").  A leading "v" is
/// ignored, missing components count as 0 ("3.2" equals "3.2.0"), and anything after the numbers
/// ("-beta", " (123)") is ignored.
+ (NSComparisonResult)compareVersion:(NSString *)version toVersion:(NSString *)otherVersion;

/// Release notes as readable plain text: Markdown headings, bullets, emphasis and links are tidied up.
+ (NSString *)plainTextFromMarkdown:(NSString *)markdown;

/// The running app's version (CFBundleShortVersionString).
+ (NSString *)currentVersion;

/// A check the user asked for: always runs, and always reports the outcome, including
/// "you're up to date" and errors.
- (void)checkNow;

/// The automatic check: runs at most once a day, only if checking for updates is turned on in
/// Preferences, and stays quiet unless there is a new version the user hasn't skipped.
- (void)checkAutomaticallyIfDue;

/// Keeps Sparkle's automatic check preference synchronized with Preferences -> General.
- (void)setAutomaticChecksEnabled:(BOOL)enabled;

/// YES when Sparkle 2 is compiled in and SUPublicEDKey + SUFeedURL are configured.
- (BOOL)isSparkleConfigured;

@end

NS_ASSUME_NONNULL_END
