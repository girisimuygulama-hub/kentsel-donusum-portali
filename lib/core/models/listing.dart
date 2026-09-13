import 'package:cloud_firestore/cloud_firestore.dart';

class Listing {
  const Listing({
    required this.id,
    required this.title,
    required this.city,
    required this.district,
    required this.neighborhood,
    required this.projectType,
    required this.summary,
    required this.unitCount,
    required this.status,
  });

  final String id;
  final String title;
  final String city;
  final String district;
  final String neighborhood;
  final String projectType;
  final String summary;
  final int unitCount;
  final String status;

  String get locationLabel => [city, district, neighborhood].where((part) => part.isNotEmpty).join(' · ');

  factory Listing.fromSnapshot(DocumentSnapshot<Map<String, dynamic>> snapshot) {
    final data = snapshot.data();
    if (data == null) {
      throw StateError('İlan verisi bulunamadı.');
    }

    return Listing(
      id: snapshot.id,
      title: data['title'] as String? ?? 'İsimsiz ilan',
      city: data['city'] as String? ?? '',
      district: data['district'] as String? ?? '',
      neighborhood: data['neighborhood'] as String? ?? '',
      projectType: data['projectType'] as String? ?? 'Kentsel dönüşüm',
      summary: data['summary'] as String? ?? '',
      unitCount: data['unitCount'] as int? ?? 0,
      status: data['status'] as String? ?? 'draft',
    );
  }
}
