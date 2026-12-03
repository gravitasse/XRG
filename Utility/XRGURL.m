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
//  XRGURL.m
//

#import "XRGURL.h"

NSString		*userAgent = nil;

@implementation XRGURL
- (instancetype) init {
	if (self = [super init]) {
		_dataTask = nil;
		_url = nil;
		_urlString = nil;
		_urlData = nil;
		_isLoading = NO;
		_dataReady = NO;
		_errorOccurred = NO;
		_cacheMode = XRGURLCacheIgnore;
	}
    
    return self;
}

- (instancetype) initWithURLString:(NSString *)urlS {
	if (self = [self init]) {
		[self setURLString:urlS];
	}
	
	return self;
}

- (void) dealloc {
	[_dataTask cancel];
}

#pragma mark Getter/Setters
- (void) setURLString:(NSString *)newString {
	if (newString != _urlString) {
		_urlString = newString;
		
		// Need to reset our URL object now.
		if ([_urlString length] > 0) {
			[self setURL:[NSURL URLWithString:_urlString]];
		}
		else {
			[self setURL:nil];
		}
	}
}

+ (NSString *) userAgent {
	return userAgent;
}

+ (void) setUserAgent:(NSString *)newAgent {
	userAgent = newAgent;
}

- (void) setData:(NSData *)newData {
	NSMutableData *newMutableData = newData ? [NSMutableData dataWithData:newData] : nil;
	
	_urlData = newMutableData;
}

- (void) appendData:(NSData *)appendData {
	if (_urlData != nil) {
		[_urlData appendData:appendData];
	}
	else {
		[self setData:[NSMutableData dataWithLength:0]];
		[_urlData appendData:appendData];
	}
}

- (void) setUserAgentForRequest:(NSMutableURLRequest *)request {
	if ([XRGURL userAgent] != nil) {
		[request setValue:[XRGURL userAgent] forHTTPHeaderField:@"User-Agent"];
	}
}

- (NSMutableURLRequest *) request {
	NSURLRequestCachePolicy policy = NSURLRequestReloadIgnoringLocalCacheData;
	if (self.cacheMode == XRGURLCacheUse)  policy = NSURLRequestReturnCacheDataElseLoad;
	if (self.cacheMode == XRGURLCacheOnly) policy = NSURLRequestReturnCacheDataDontLoad;

	NSMutableURLRequest *request = [NSMutableURLRequest requestWithURL:self.url cachePolicy:policy timeoutInterval:60];
	[self setUserAgentForRequest:request];
	return request;
}

// An HTTP error status (e.g. 404 or 429) counts as a failed load, the same as a network error.
+ (BOOL) isSuccessfulResponse:(NSURLResponse *)response error:(NSError *)error data:(NSData *)data {
	if (error != nil || data == nil) return NO;
	if ([response isKindOfClass:[NSHTTPURLResponse class]]) {
		NSInteger status = [(NSHTTPURLResponse *)response statusCode];
		if (status < 200 || status >= 300) return NO;
	}
	return YES;
}

#pragma mark Action Methods
- (void) loadURLInForeground {
	if (![self prepareForURLLoad]) {
		self.errorOccurred = YES;
		return;
	}

	__block NSData *result = nil;
	__block BOOL success = NO;
	dispatch_semaphore_t done = dispatch_semaphore_create(0);
	NSURLSessionDataTask *task = [[NSURLSession sharedSession] dataTaskWithRequest:[self request] completionHandler:^(NSData *data, NSURLResponse *response, NSError *error) {
		success = [XRGURL isSuccessfulResponse:response error:error data:data];
		result = data;
		dispatch_semaphore_signal(done);
	}];
	[task resume];
	dispatch_semaphore_wait(done, DISPATCH_TIME_FOREVER);

	[self setData:success ? result : nil];
	if (!success) self.errorOccurred = YES;
	self.dataReady = YES;
}

- (void) loadURLInBackground {
	if (![self prepareForURLLoad]) {
		self.errorOccurred = YES;
		return;
	}
	
#ifdef XRG_DEBUG
	NSLog(@"[XRGURL] Started Background Loading %@", self.urlString);
#endif
	
	[self.dataTask cancel];
	self.isLoading = YES;

	__weak typeof(self) weakSelf = self;
	__block NSURLSessionDataTask *task = nil;
	task = [[NSURLSession sharedSession] dataTaskWithRequest:[self request] completionHandler:^(NSData *data, NSURLResponse *response, NSError *error) {
		BOOL success = [XRGURL isSuccessfulResponse:response error:error data:data];

		// Callers poll isDataReady / didErrorOccur from the main thread, so update state there.
		dispatch_async(dispatch_get_main_queue(), ^{
			XRGURL *strongSelf = weakSelf;
			// Ignore the result of a load that was cancelled or replaced by a newer one.
			if (strongSelf == nil || strongSelf.dataTask != task) return;

			strongSelf.dataTask = nil;
			strongSelf.isLoading = NO;
			if (success) {
				[strongSelf setData:data];
				strongSelf.dataReady = YES;
			}
			else {
#ifdef XRG_DEBUG
				NSLog(@"[XRGURL] Failed Loading %@: %@", strongSelf.urlString, error.localizedDescription);
#endif
				strongSelf.errorOccurred = YES;
			}
		});
	}];
	self.dataTask = task;
	[task resume];
}

// Returns whether or not the URL is ready to load.
- (BOOL) prepareForURLLoad {
	// Check to make sure we have a valid NSURL object.
	if (self.urlString == nil) {
		return NO;
	}
	
	if (self.url == nil) {
		[self setURL:[NSURL URLWithString:self.urlString]];
		
		if (self.url == nil) {
			return NO;
		}
	}
	
	// Clear out the old data.
	self.dataReady = NO;
	self.errorOccurred = NO;
	[self setData:nil];
	
	return YES;
}

- (void) cancelLoading {
	[self.dataTask cancel];
	self.dataTask = nil;
    
	[self setData:nil];
    
	self.errorOccurred = NO;
    self.dataReady = NO;
	self.isLoading = NO;
}

#pragma mark Status Methods
- (BOOL) haveGoodURL {
    return (self.url != nil);
}

@end
