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
//  XRGWindowFrame.h
//
//  Helpers for putting the graph window back where it was saved.  AppKit restores a window's
//  autosaved frame while the nib loads, but it moves it to the active display when there is more
//  than one, so XRG re-applies the saved frame itself when it still fits on a connected screen.
//

#import <Cocoa/Cocoa.h>

/// The window frame in a string written by -[NSWindow saveFrameUsingName:] ("x y w h sx sy sw sh",
/// possibly followed by more data).  Returns NSZeroRect if the string isn't one.
NSRect XRGFrameFromSavedFrameString(NSString *saved);

/// Whether a frame should be restored as-is: its size is positive and the middle of its top edge
/// (where the title is) lies on one of the given screen frames.
BOOL XRGFrameIsRestorable(NSRect frame, NSArray<NSValue *> *screenFrames);

/// The frame moved (not resized, unless it is bigger than the area) so it lies inside visibleFrame.
NSRect XRGFrameMovedInside(NSRect frame, NSRect visibleFrame);

/// Where to show a window XRG brings up on request (Preferences, Sensors) so the user sees it on the
/// screen they're working on: centered in visibleFrame if its middle isn't on it, then moved inside it.
NSRect XRGFrameForPresenting(NSRect frame, NSRect visibleFrame);
