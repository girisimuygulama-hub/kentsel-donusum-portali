import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';

import '../models/user_profile.dart';

class UserProfileRepository {
  UserProfileRepository({FirebaseFirestore? firestore})
      : _firestore = firestore ?? FirebaseFirestore.instance;

  final FirebaseFirestore _firestore;

  DocumentReference<Map<String, dynamic>> _reference(String uid) =>
      _firestore.collection('users').doc(uid);

  Stream<UserProfile?> watchProfile(String uid) {
    return _reference(uid).snapshots().map(
          (snapshot) => snapshot.exists ? UserProfile.fromSnapshot(snapshot) : null,
        );
  }

  Future<void> createInitialProfile({
    required User user,
    required String displayName,
    required String phone,
  }) async {
    final reference = _reference(user.uid);
    final existing = await reference.get();
    if (existing.exists) {
      return;
    }

    await reference.set({
      'uid': user.uid,
      'email': user.email ?? '',
      'displayName': displayName.trim(),
      'phone': phone.trim(),
      'role': 'citizen',
      'accountStatus': 'pending',
      'membershipStatus': 'none',
      'contractorApplicationStatus': 'notApplied',
      'emailVerified': user.emailVerified,
      'createdAt': FieldValue.serverTimestamp(),
      'updatedAt': FieldValue.serverTimestamp(),
    });
  }

  Future<void> synchronizeEmailVerification(User user) async {
    await user.reload();
    final refreshedUser = FirebaseAuth.instance.currentUser;
    if (refreshedUser == null) {
      return;
    }
    await refreshedUser.getIdToken(true);

    await _reference(refreshedUser.uid).update({
      'emailVerified': refreshedUser.emailVerified,
      'updatedAt': FieldValue.serverTimestamp(),
    });
  }
}
