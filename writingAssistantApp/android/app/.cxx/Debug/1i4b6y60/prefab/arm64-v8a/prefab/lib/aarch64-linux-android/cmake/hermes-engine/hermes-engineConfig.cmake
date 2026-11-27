if(NOT TARGET hermes-engine::libhermes)
add_library(hermes-engine::libhermes SHARED IMPORTED)
set_target_properties(hermes-engine::libhermes PROPERTIES
    IMPORTED_LOCATION "C:/Users/soura/.gradle/caches/transforms-3/25ff66fcf26cf5f2010b5fbba62eedfc/transformed/jetified-hermes-android-0.72.6-debug/prefab/modules/libhermes/libs/android.arm64-v8a/libhermes.so"
    INTERFACE_INCLUDE_DIRECTORIES "C:/Users/soura/.gradle/caches/transforms-3/25ff66fcf26cf5f2010b5fbba62eedfc/transformed/jetified-hermes-android-0.72.6-debug/prefab/modules/libhermes/include"
    INTERFACE_LINK_LIBRARIES ""
)
endif()

