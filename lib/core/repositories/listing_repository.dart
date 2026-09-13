import 'package:cloud_firestore/cloud_firestore.dart';

import '../models/listing.dart';

class ListingRepository {
  ListingRepository({FirebaseFirestore? firestore})
      : _firestore = firestore ?? FirebaseFirestore.instance;

  final FirebaseFirestore _firestore;

  Stream<List<Listing>> watchPublishedListings() {
    return _firestore
        .collection('listings')
        .where('status', isEqualTo: 'published')
        .orderBy('publishedAt', descending: true)
        .snapshots()
        .map((snapshot) => snapshot.docs.map(Listing.fromSnapshot).toList(growable: false));
  }

  Future<Map<String, dynamic>?> getRestrictedListing(String listingId) async {
    final snapshot = await _firestore.collection('listingRestricted').doc(listingId).get();
    return snapshot.data();
  }
}
